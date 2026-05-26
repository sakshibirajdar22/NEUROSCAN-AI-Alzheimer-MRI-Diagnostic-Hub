import os
from utils.predict import predict_image
from utils.pdf_report import generate_pdf

def test_prediction():
    image_filename = "07d51e4d-5724-461c-ac84-fedfaed9747e.jpg"
    image_path = os.path.join("uploads", image_filename)
    
    if not os.path.exists(image_path):
        print(f"Test image not found at: {image_path}")
        return
        
    print(f"Running predict_image for: {image_path}")
    result = predict_image(image_path)
    
    print("\nPrediction Result:")
    for key, val in result.items():
        if key == "all_scores":
            print(f"  {key}:")
            for cls_name, score in val.items():
                print(f"    {cls_name}: {score}%")
        else:
            print(f"  {key}: {val}")
            
    # Verify that files were created
    gradcam_path = result.get("gradcam_path")
    if gradcam_path and os.path.exists(gradcam_path):
        print(f"\n[SUCCESS] Grad-CAM image created successfully at: {gradcam_path}")
    else:
        print("\n[FAIL] Grad-CAM image was NOT created or path was not returned.")
        
    report_path = os.path.join("reports", "test_report.pdf")
    print(f"\nGenerating test PDF report at: {report_path}")
    generate_pdf(image_path, result, report_path)
    
    if os.path.exists(report_path):
        print(f"[SUCCESS] PDF report created successfully at: {report_path}")
    else:
        print("[FAIL] PDF report was NOT created.")

if __name__ == "__main__":
    test_prediction()
