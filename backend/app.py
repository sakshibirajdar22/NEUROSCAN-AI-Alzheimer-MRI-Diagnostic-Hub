from flask import Flask, request, jsonify, send_file, send_from_directory
from flask_cors import CORS

import os
import uuid

from utils.predict import predict_image
from utils.pdf_report import generate_pdf

app = Flask(__name__)

CORS(app)

UPLOAD_FOLDER = "uploads"
REPORT_FOLDER = "reports"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(REPORT_FOLDER, exist_ok=True)

@app.route("/predict", methods=["POST"])
def predict():

    if "image" not in request.files:
        return jsonify({
            "error": "No image uploaded"
        }), 400

    file = request.files["image"]

    filename = f"{uuid.uuid4()}.jpg"

    filepath = os.path.join(
        UPLOAD_FOLDER,
        filename
    )

    file.save(filepath)

    result = predict_image(filepath)

    report_name = f"{uuid.uuid4()}.pdf"

    report_path = os.path.join(
        REPORT_FOLDER,
        report_name
    )

    generate_pdf(filepath, result, report_path)

    return jsonify({
        "prediction": result["prediction"],
        "confidence": result["confidence"],
        "all_scores": result["all_scores"],
        "gradcam": result.get("gradcam"),
        "original_url": result.get("original_url"),
        "llm_explanations": result.get("llm_explanations"),
        "shap": result.get("shap"),
        "report_url": f"http://127.0.0.1:5000/download/{report_name}"
    })

@app.route("/uploads/<filename>")
def serve_upload(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)

@app.route("/download/<filename>")
def download_report(filename):

    path = os.path.join(REPORT_FOLDER, filename)

    return send_file(path, as_attachment=True)

if __name__ == "__main__":
    app.run(debug=True)