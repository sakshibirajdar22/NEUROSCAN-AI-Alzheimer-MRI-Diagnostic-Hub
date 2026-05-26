# 🧠 NEUROSCAN AI: Alzheimer MRI Diagnostic Hub

> A clinical-grade, state-of-the-art **Explainable AI (XAI)** medical workstation for detecting Alzheimer's disease severity from brain structural MRI scans. By combining high-accuracy deep learning with real-time Grad-CAM backpropagation and OpenAI-powered diagnostics copilot synthesis, it translates raw topological matrices into actionable patient and clinician insights.

---

## 🚀 Key Clinical Features

### 1. Advanced Structural Diagnostic Classification
- Leverages an **EfficientNet-B3** backbone fine-tuned to classify axial brain T1/T2 scans into four diagnostic severity stages:
  - **Non-Demented** (Healthy Baseline)
  - **Very Mild Demented** (Early/Borderline markers)
  - **Mild Demented** (Moderate neurodegeneration)
  - **Moderate Demented** (Advanced localized tissue atrophy)

### 2. Interactive Explainable AI (Grad-CAM Visualizer)
- **Topological Backpropagation**: Traces model activations inside the nested `efficientnetb3/top_conv` feature maps in real-time.
- **Custom Dual-Tone LUT Colormapping**: Highlighted regions glow in warm colors (red, orange, yellow) indicating pathological focus, while structurally normal tissue remains cool blue/purple. Backgrounds are kept pitch black using grayscale intensity modulation to preserve realistic T1/T2 scan texture.
- **Interactive Workbench Modes**:
  - **Grid Comparison**: Displays the original axial scan next to the AI-attention heatmap.
  - **Dynamic Blending Slider**: Smoothly adjust the overlay opacity from 0% (pure MRI texture) to 100% (pure attention heatmap) in real-time.
  - **Hover Zoom Magnifier (2.5X)**: Inspect deep brain structures (like the hippocampi or ventricles) with high-fidelity magnification.
  - **Crosshair HUD**: Tracks anatomical pixel coordinates overlaying scan coordinates.

### 3. OpenAI Telemetry Copilot Synthesis
- **Dynamic Dual-Audience Narratives**: Prompt-engineered via OpenAI `gpt-4o-mini` to translate diagnostic indices and activation weights:
  - **Patient Companion Guide**: Warm, empathetic, and jargon-free reassurance with positive cognitive exercises.
  - **Clinician Diagnostics**: Anatomically precise radiologist summaries tracking localized volume thinnings.
- **Actionable Health Recommendations**: Generates exactly three targeted wellness next-steps for the patient.
- **Offline Fallback Engine**: Seamlessly falls back to pre-defined clinical summaries if API keys are missing or credentials fail.

### 4. Professional Physical PDF Reports
- Generates downloadable clinical diagnostic reports featuring patient metadata, full activation scores, side-by-side MRI/Grad-CAM tables, and printed radiologist commentaries.

---

## 📂 Repository Structure

```text
alzheimer app/
├── backend/
│   ├── model/
│   │   └── alzheimer_final.keras  # Fine-tuned EfficientNet-B3 model
│   ├── reports/                   # Saved PDF diagnostic reports
│   ├── uploads/                   # Ingested MRI scans & generated Grad-CAM overlays
│   ├── utils/
│   │   ├── llm_copilot.py         # OpenAI API prompts & fallback dictionary
│   │   ├── pdf_report.py          # ReportLab custom multi-image PDF builder
│   │   ├── predict.py             # Grad-CAM backpropagation and LUT blending
│   │   └── preprocess.py          # Axial scan resizing & float preprocessing
│   ├── .env                       # Credentials (OPENAI_API_KEY)
│   ├── app.py                     # Flask backend API & static file routes
│   └── requirements.txt           # Python library dependencies
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AICopilot.jsx      # Streaming companion tabs & typing animator
│   │   │   ├── ConfidenceChart.jsx# Neon SVG-gradient probability chart
│   │   │   ├── DiagnosticViewer.jsx# Overlay sliders, lens magnifier & crosshairs
│   │   │   ├── PredictionCard.jsx # Glowing severity badges & risk bulletins
│   │   │   └── UploadBox.jsx      # Drag-and-drop dropzone with helper crosshairs
│   │   ├── App.jsx                # Main clinical layout & telemetry status loaders
│   │   ├── index.css              # Custom glassmorphic CSS design system
│   │   └── main.jsx
│   ├── index.html                 # Embedded telemetry fonts
│   └── package.json               # Node.js dependencies (Vite, Recharts, Axios)
```

---

## 🛠️ Installation & Setup

### Prerequisites
- **Python 3.9 - 3.11** (TensorFlow compatibility)
- **Node.js 18+** (Frontend builds)

### 1. Backend Configuration
1. Open your terminal in the `backend` directory:
   ```bash
   cd backend
   ```
2. Set up your Python virtual environment and activate it:
   ```bash
   python -m venv .venv
   .venv\Scripts\activate      # On Windows (Powershell)
   source .venv/bin/activate    # On macOS/Linux
   ```
3. Install the required libraries:
   ```bash
   pip install -r requirements.txt
   ```
4. Open [.env](file:///c:/Users/SAKSHI/Downloads/alzheimer%20app/backend/.env) and configure your OpenAI credentials:
   ```env
   OPENAI_API_KEY=sk-proj-yourOpenAISecretKeyHere
   ```

### 2. Frontend Configuration
1. Open a new terminal in the `frontend` directory:
   ```bash
   cd ../frontend
   ```
2. Install the Node packages:
   ```bash
   npm install
   ```

---

## 🚦 Launch Guide

### 1. Launch Flask Backend
In your backend terminal (with `.venv` active):
```bash
python app.py
```
*The API server starts running locally on [http://127.0.0.1:5000](http://127.0.0.1:5000)*

### 2. Launch Vite React Frontend
In your frontend terminal:
```bash
npm run dev
```
*Open [http://localhost:5173](http://localhost:5173) in your web browser to enter the diagnostic workstation!*

---

## 🩺 Diagnostic Best Practices

1. **Scan Specification**: Upload T1 or T2 axial brain slices with high anatomical contrast (centered, grayscale, minimum noise).
2. **Coordinate Telemetry**: Activate the **Overlay Mode** and move the cursor across cortical fields to inspect specific structural coordinates. Use the **Interactive Blending Slider** to compare model focus with raw radiological tissue structures.
3. **Audit PDF Reports**: Click `DOWNLOAD PDF REPORT` to output print-ready, physical copies for laboratory recordkeeping.
