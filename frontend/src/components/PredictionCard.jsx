import React from "react";

function PredictionCard({ result }) {
  const prediction = result.prediction;
  const confidence = result.confidence;

  // Determine severity configurations dynamically
  let severityClass = "stable";
  let riskTitle = "LOW RISK / NORMAL";
  let explanation = "Structural MRI scans indicate no significant neural degeneration patterns. Deep attention nodes show standard distributed focus without localized atrophy highlighting in high-impact diagnostic fields.";

  if (prediction === "Moderate Demented") {
    severityClass = "critical";
    riskTitle = "CRITICAL RISK SEVERITY";
    explanation = "Severe structural alterations and advanced localized tissue atrophy detected. AI attention overlays highly target the cortical and hippocampal zones. Immediate clinical review and follow-up cognitive examinations are recommended.";
  } else if (prediction === "Mild Demented") {
    severityClass = "warning";
    riskTitle = "MODERATE RISK SEVERITY";
    explanation = "Clear patterns of structural volume reduction identified. Neural attention nodes are strongly highlighting clusters within the temporal lobe, consistent with mild Alzheimer's disease pathology.";
  } else if (prediction === "Very Mild Demented") {
    severityClass = "moderate";
    riskTitle = "EARLY STAGE RISK SEVERITY";
    explanation = "Early/borderline markers of structural degeneration detected. The neural attention map exhibits early warm focal clusters in temporal structures, warranting baseline longitudinal monitoring.";
  }

  return (
    <div className="card">
      <div className="card-title">
        <svg style={{ width: 18, height: 18, color: "var(--accent-cyan)" }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <span>Clinical Prediction Summary</span>
      </div>

      <div className="risk-severity-container">
        <div className={`risk-badge ${severityClass}`}>
          <span style={{ fontSize: 8, display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "currentColor" }}></span>
          {riskTitle}
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
          CLASSIFIED DIAGNOSIS:
        </span>
        <h1 style={{ fontFamily: "var(--font-header)", fontSize: 26, fontWeight: 700, margin: "4px 0 8px 0" }}>
          {prediction}
        </h1>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--accent-cyan)", background: "rgba(6, 182, 212, 0.1)", padding: "2px 8px", borderRadius: 4 }}>
            CONFIDENCE: {confidence}%
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
            MODEL: EFFICIENTNET-B3
          </span>
        </div>
      </div>

      <div className="diagnostic-bulletin">
        <div className="bulletin-header">
          <svg style={{ width: 14, height: 14, color: "var(--accent-cyan)" }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>AI Explanation Commentary</span>
        </div>
        <p>{explanation}</p>
        <p style={{ marginTop: 8, fontSize: 11, color: "var(--text-muted)" }}>
          Note: Warm colormap coordinates (orange/red) point directly to areas that highly influenced the classifier. Check the interactive blending viewer to locate aligned scans.
        </p>
      </div>

      {result.report_url && (
        <a href={result.report_url} download style={{ textDecoration: "none" }}>
          <button className="download-btn">
            <svg style={{ width: 16, height: 16 }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            DOWNLOAD PDF REPORT
          </button>
        </a>
      )}
    </div>
  );
}

export default PredictionCard;