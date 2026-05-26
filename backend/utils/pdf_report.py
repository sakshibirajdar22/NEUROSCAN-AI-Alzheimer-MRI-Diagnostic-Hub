from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Image,
    Table,
    TableStyle
)

from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors

import os
from datetime import datetime

def generate_pdf(image_path, result, output_path):

    doc = SimpleDocTemplate(output_path, pagesize=letter)

    styles = getSampleStyleSheet()

    elements = []

    # Premium Title Styling
    title = Paragraph(
        "<font size=24 color='#1e293b'><b>Alzheimer MRI AI Diagnostic Report</b></font>",
        styles['Title']
    )

    elements.append(title)
    elements.append(Spacer(1, 15))

    # Diagnostic Commentary Header
    meta_text = f"""
    <b>Facility:</b> Neurological AI Research Lab<br/>
    <b>Date:</b> {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}<br/>
    <b>Scan Matrix:</b> 224x224 (EfficientNet-B3 Activation)<br/>
    """
    elements.append(Paragraph(meta_text, styles['Normal']))
    elements.append(Spacer(1, 15))

    # Side-by-side MRI and Grad-CAM Heatmap
    img_orig = Image(image_path, width=220, height=220)
    gradcam_path = result.get("gradcam_path")
    
    if gradcam_path and os.path.exists(gradcam_path):
        img_grad = Image(gradcam_path, width=220, height=220)
        
        # Labels for images
        label_style = styles['Normal']
        orig_label = Paragraph("<font color='#475569'><b>[1] Original Brain MRI</b></font>", label_style)
        grad_label = Paragraph("<font color='#b91c1c'><b>[2] Neural Network Attention (Grad-CAM)</b></font>", label_style)
        
        # Display images and labels in table
        table_data = [
            [img_orig, img_grad],
            [orig_label, grad_label]
        ]
        
        img_table = Table(table_data, colWidths=[240, 240])
        img_table.setStyle(TableStyle([
            ('ALIGN', (0,0), (-1,-1), 'CENTER'),
            ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
            ('BOTTOMPADDING', (0,0), (-1,-1), 6),
            ('TOPPADDING', (0,1), (-1,1), 4),
        ]))
        elements.append(img_table)
    else:
        elements.append(img_orig)

    elements.append(Spacer(1, 20))

    # AI Prediction breakdown
    prediction_html = f"""
    <font size=14 color='#1e3a8a'><b>Diagnostic Finding:</b></font><br/>
    <b>AI Classification:</b> {result['prediction']}<br/>
    <b>Prediction Confidence:</b> {result['confidence']}%<br/>
    """
    elements.append(Paragraph(prediction_html, styles['BodyText']))
    elements.append(Spacer(1, 15))

    # All Scores breakdown
    score_text = "<b>Alzheimer Severity Confidence Index Breakdown:</b><br/>"
    for key, value in result["all_scores"].items():
        score_text += f"&nbsp;&nbsp;&bull;&nbsp;{key}: {value}%<br/>"

    elements.append(
        Paragraph(score_text, styles['BodyText'])
    )
    elements.append(Spacer(1, 15))

    # LLM Neuroradiological Synthesis section
    llm_explanations = result.get("llm_explanations")
    if llm_explanations and "clinician_narrative" in llm_explanations:
        clin_text = f"""
        <font size=11 color='#1e3a8a'><b>LLM Diagnostic Telemetry Copilot Synthesis:</b></font><br/>
        <font size=10 color='#1e293b'>{llm_explanations['clinician_narrative']}</font>
        """
        elements.append(Paragraph(clin_text, styles['BodyText']))
        elements.append(Spacer(1, 12))

    # Explainable AI comments
    xai_text = """
    <font size=9 color='#475569'><i><b>Explainable AI (XAI) Commentary:</b> The neural attention heatmap overlay represents topological regions of high model focus computed via Grad-CAM (Gradient-weighted Class Activation Mapping). Warm glowing regions (red/orange) highlight areas of significant structural differences that influenced the neural network's decision, particularly in temporal/hippocampal regions, while cool purple/blue zones indicate low-attention, structurally normal tissue.</i></font>
    """
    elements.append(Paragraph(xai_text, styles['Normal']))

    doc.build(elements)