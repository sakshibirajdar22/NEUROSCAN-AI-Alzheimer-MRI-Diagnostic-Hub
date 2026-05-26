import tensorflow as tf
import numpy as np
import cv2
import os

from utils.preprocess import preprocess_image

model = tf.keras.models.load_model(
    "model/alzheimer_final.keras",
    compile=False
)

CLASSES = [
    "Mild Demented",
    "Moderate Demented",
    "Non Demented",
    "Very Mild Demented"
]

def generate_gradcam_heatmap(image_path, model, predicted_index):
    # 1. Load original image
    orig_img = cv2.imread(image_path)
    if orig_img is None:
        raise FileNotFoundError(f"Original image not found: {image_path}")
    
    # 2. Get preprocessed image for prediction
    processed_img = preprocess_image(image_path)
    
    # 3. Access nested layers
    submodel = model.get_layer("efficientnetb3")
    conv_layer = submodel.get_layer("top_conv")
    
    # Sub-grad model for efficientnetb3
    sub_grad_model = tf.keras.models.Model(
        inputs=submodel.inputs,
        outputs=[conv_layer.output, submodel.output]
    )
    
    # Grab remaining model layers
    pooling = model.get_layer("global_average_pooling2d_2")
    bn = model.get_layer("batch_normalization_2")
    dense1 = model.get_layer("dense_6")
    dropout1 = model.get_layer("dropout_4")
    dense2 = model.get_layer("dense_7")
    dropout2 = model.get_layer("dropout_5")
    dense3 = model.get_layer("dense_8")
    
    # Compute gradients via tape
    with tf.GradientTape() as tape:
        conv_outputs, submodel_out = sub_grad_model(processed_img)
        tape.watch(conv_outputs)
        
        x = pooling(submodel_out)
        x = bn(x)
        x = dense1(x)
        x = dropout1(x, training=False)
        x = dense2(x)
        x = dropout2(x, training=False)
        preds = dense3(x)
        
        class_channel = preds[:, predicted_index]
        
    grads = tape.gradient(class_channel, conv_outputs)
    pooled_grads = tf.reduce_mean(grads, axis=(0, 1, 2))
    conv_outputs_val = conv_outputs[0]
    
    # Weighted average of feature maps
    heatmap = conv_outputs_val @ pooled_grads[..., tf.newaxis]
    heatmap = tf.squeeze(heatmap).numpy()
    
    # ReLU
    heatmap = np.maximum(heatmap, 0.0)
    
    # Normalize to [0, 1]
    max_val = np.max(heatmap)
    if max_val > 0:
        heatmap = heatmap / max_val
        
    # Resize heatmap to original image dimensions
    heatmap_resized = cv2.resize(heatmap, (orig_img.shape[1], orig_img.shape[0]))
    
    # Create custom 256-color LUT for clinical diagnostic style
    # Cool blues/purples for normal tissue, glowing warm colors for high-attention regions
    lut = np.zeros((256, 3), dtype=np.uint8)
    for i in range(256):
        v = i / 255.0
        if v < 0.25:
            # Interpolate deep purple (50, 10, 30) to cool blue (200, 100, 0)
            t = v / 0.25
            b = int(50 + t * (200 - 50))
            g = int(10 + t * (100 - 10))
            r = int(30 + t * (0 - 30))
        elif v < 0.5:
            # Interpolate cool blue (200, 100, 0) to green-cyan (120, 220, 0)
            t = (v - 0.25) / 0.25
            b = int(200 + t * (120 - 200))
            g = int(100 + t * (220 - 100))
            r = int(0)
        elif v < 0.75:
            # Interpolate green-cyan (120, 220, 0) to orange-yellow (0, 180, 255)
            t = (v - 0.5) / 0.25
            b = int(120 + t * (0 - 120))
            g = int(220 + t * (180 - 220))
            r = int(t * 255)
        else:
            # Interpolate orange-yellow (0, 180, 255) to bright glowing red (0, 30, 255)
            t = (v - 0.75) / 0.25
            b = int(0)
            g = int(180 + t * (30 - 180))
            r = int(255)
        lut[i] = [b, g, r]
        
    # Apply color map LUT via robust numpy direct indexing
    heatmap_grayscale = (heatmap_resized * 255).astype(np.uint8)
    heatmap_color = lut[heatmap_grayscale]
    
    # Convert original to grayscale for clean colorization blending
    orig_gray = cv2.cvtColor(orig_img, cv2.COLOR_BGR2GRAY)
    orig_gray_norm = orig_gray.astype(np.float32) / 255.0
    orig_gray_norm = np.expand_dims(orig_gray_norm, axis=-1)
    
    # Modulate colored heatmap with MRI tissue structure (leaves dark areas black)
    gradcam_overlay = (heatmap_color.astype(np.float32) * (0.2 + 0.8 * orig_gray_norm)).astype(np.uint8)
    
    # Strict background thresholding to keep it perfectly pitch black
    bg_mask = orig_gray < 8
    gradcam_overlay[bg_mask] = 0
    
    return gradcam_overlay

def predict_image(image_path):

    processed = preprocess_image(image_path)

    predictions = model.predict(processed, verbose=0)[0]
    predictions = tf.nn.softmax(predictions).numpy()

    predicted_index = np.argmax(predictions)

    predicted_class = CLASSES[predicted_index]

    confidence = float(np.max(predictions) * 100)

    scores = {
        CLASSES[i]: round(float(predictions[i] * 100), 2)
        for i in range(len(CLASSES))
    }
    
    # Generate and save Grad-CAM heatmap overlay
    try:
        gradcam_img = generate_gradcam_heatmap(image_path, model, predicted_index)
        
        # Save saved file with relative filename
        dir_name = os.path.dirname(image_path)
        base_name = os.path.basename(image_path)
        gradcam_filename = f"gradcam_{base_name}"
        gradcam_path = os.path.join(dir_name, gradcam_filename)
        
        cv2.imwrite(gradcam_path, gradcam_img)
        
        gradcam_url = f"http://127.0.0.1:5000/uploads/{gradcam_filename}"
        original_url = f"http://127.0.0.1:5000/uploads/{base_name}"
    except Exception as e:
        print("Error generating Grad-CAM:", e)
        gradcam_url = None
        gradcam_path = None
        original_url = None

    # Call LLM Copilot dynamic narrative generator
    try:
        from utils.llm_copilot import generate_copilot_explanations
        llm_explanations = generate_copilot_explanations(predicted_class, round(confidence, 2), scores)
    except Exception as e:
        print("Error calling LLM Copilot:", e)
        llm_explanations = None

    return {
        "prediction": predicted_class,
        "confidence": round(confidence, 2),
        "all_scores": scores,
        "gradcam": gradcam_url,
        "gradcam_path": gradcam_path,
        "original_url": original_url,
        "llm_explanations": llm_explanations
    }