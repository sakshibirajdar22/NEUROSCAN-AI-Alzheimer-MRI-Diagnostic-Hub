import { useState, useEffect } from "react";
import axios from "axios";

import UploadBox from "./components/UploadBox";
import PredictionCard from "./components/PredictionCard";
import ConfidenceChart from "./components/ConfidenceChart";
import DiagnosticViewer from "./components/DiagnosticViewer";
import AICopilot from "./components/AICopilot";

function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loaderStep, setLoaderStep] = useState(0);

  // Clinical Theme state & localstorage persistence
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    if (theme === "light") {
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const loaderPhrases = [
    "INITIALIZING TENSORFLOW COGNITIVE RUNTIME...",
    "EXTRACTING BRAIN AXIAL TOPOLOGY (224x224)...",
    "COMPUTING EFFICIENTNET-B3 CLASS ACTIVATIONS...",
    "EXECUTING GRAD-CAM GRADIENT BACKPROPAGATION...",
    "CONSTRUCTING CLINICAL DUAL-TONE HEATMAP LUT...",
    "MODULATING HIPPOCAMPAL ATTENTION INTENSITY...",
    "COMPILING PDF DIAGNOSTIC REPORT..."
  ];

  // Rotate loading steps for deep scientific immersion
  useEffect(() => {
    let interval;
    if (loading) {
      setLoaderStep(0);
      interval = setInterval(() => {
        setLoaderStep((prev) => (prev + 1) % loaderPhrases.length);
      }, 1500);
    } else {
      setLoaderStep(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleFile = (selected) => {
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setResult(null); // Clear previous result on new file select
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/predict",
        formData
      );
      setResult(response.data);
    } catch (error) {
      console.error("API error:", error);
    }
    setLoading(false);
  };

  return (
    <div className="container">
      {/* Premium Clinical Telemetry Header */}
      <header className="title-container">
        <div>
          <div className="title-main">
            <svg style={{ width: 36, height: 36, color: "var(--accent-cyan)", filter: theme === "dark" ? "drop-shadow(0 0 8px var(--accent-cyan-glow))" : "none" }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
            </svg>
            <span>NEUROSCAN AI</span>
            <span className="title-badge">v3.5.0-CLINICAL</span>
          </div>
        </div>
        <div className="title-sub">
          <span style={{ color: "var(--accent-cyan)" }}>// SYSTEM_STATUS: ONLINE</span>
          <div className="title-sub-controls">
            <span>ENGINE: EFFICIENTNET-B3</span>
            <button className="theme-switcher-btn" onClick={toggleTheme} title="Toggle Clinical Theme">
              {theme === "dark" ? (
                <>
                  <svg style={{ width: 13, height: 13, fill: "currentColor" }} viewBox="0 0 24 24">
                    <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/>
                  </svg>
                  <span>SURGICAL LIGHT</span>
                </>
              ) : (
                <>
                  <svg style={{ width: 13, height: 13, fill: "currentColor" }} viewBox="0 0 24 24">
                    <path d="M12.3 22h-.1c-5.5-.2-10-4.8-10-10.3S6.7 1.8 12.2 2c.3 0 .6.1.8.4.2.3.2.6 0 .8-2.6 3.1-1.9 7.7 1.6 10 2.2 1.4 5 1.4 7.2-.1.3-.2.6-.2.8 0 .3.2.4.5.4.8-.8 4.4-4.8 8.1-10.3 8.1z"/>
                  </svg>
                  <span>TELEMETRY DARK</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Grid Workspace */}
      <main className="dashboard-grid">
        {/* Sidebar Controls */}
        <section className="sidebar">
          <div className="card">
            <div className="card-title">
              <svg style={{ width: 18, height: 18, color: "var(--accent-cyan)" }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              <span>Scan Ingestion Node</span>
            </div>

            <UploadBox
              setFile={handleFile}
              preview={preview}
            />

            <div style={{ marginTop: 20 }}>
              <button 
                onClick={handleUpload}
                disabled={!file || loading}
              >
                {loading ? (
                  <>
                    <svg className="loader-pulse-ring" style={{ width: 16, height: 16, border: "2px solid transparent", borderTopColor: "#fff", animation: "spin-loader 1s infinite linear" }} viewBox="0 0 24 24"></svg>
                    <span>INGESTING...</span>
                  </>
                ) : (
                  <>
                    <svg style={{ width: 16, height: 16 }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14.7 15.3a2.828 2.828 0 11-4 0M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>ANALYZE BRAIN MRI</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {result && (
            <PredictionCard result={result} />
          )}
        </section>

        {/* Diagnostic Workstation Viewport */}
        <section className="main-workbench">
          {loading ? (
            <div className="card loader-overlay">
              <div className="loader-pulse-ring"></div>
              <div className="loader-status-text">
                {loaderPhrases[loaderStep]}
              </div>
              <div className="loader-detail-text" style={{ fontFamily: "var(--font-mono)" }}>
                BACKPROPAGATING GRADIENTS THROUGH TOPOLOGY LAYER top_conv...
              </div>
            </div>
          ) : result ? (
            <>
              {/* State-of-the-art Interactive Grad-CAM Viewer */}
              <DiagnosticViewer result={result} />
              
              {/* AI Diagnostics Telemetry Copilot */}
              <AICopilot result={result} />
              
              {/* Probability Chart */}
              <ConfidenceChart scores={result.all_scores} />
            </>
          ) : (
            <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 400, textAlign: "center", padding: 40 }}>
              <div className="preview-grid" style={{ zIndex: 0 }}></div>
              <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
                <svg style={{ width: 64, height: 64, color: "var(--card-border)", strokeWidth: 1.2 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <div style={{ fontFamily: "var(--font-header)", fontSize: 20, fontWeight: 600 }}>
                  Diagnostic Console Standby
                </div>
                <p style={{ color: "var(--text-secondary)", fontSize: 14, maxWidth: 450, lineHeight: 1.6 }}>
                  Please load a structural brain MRI scan (T1/T2 axial slices) into the Ingestion Node on the left, then click "ANALYZE BRAIN MRI" to execute the Deep Explainable AI diagnosis pipeline.
                </p>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-muted)", border: "1px solid var(--card-border)", padding: "6px 12px", borderRadius: 6, background: "rgba(0,0,0,0.2)" }}>
                  COORD_TENSOR_STATE: DISCONNECTED
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;