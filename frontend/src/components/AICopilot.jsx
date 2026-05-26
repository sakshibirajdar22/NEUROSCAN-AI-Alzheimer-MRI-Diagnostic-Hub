import React, { useState, useEffect } from "react";

function AICopilot({ result }) {
  const [activeTab, setActiveTab] = useState("patient"); // "patient" or "clinician"
  const [displayedText, setDisplayedText] = useState("");
  
  const explanations = result?.llm_explanations || {};
  const patientText = explanations.patient_narrative || "System standby for diagnostic input.";
  const clinicianText = explanations.clinician_narrative || "No active tensor readings in log.";
  const recommendations = explanations.actionable_recommendations || [
    "Schedule baseline consultation with primary care manager.",
    "Introduce cognitively stimulating visual tasks daily.",
    "Arrange follow-up MRI in 6-12 months to monitor volumetric changes."
  ];

  const textToType = activeTab === "patient" ? patientText : clinicianText;

  // Real-time AI Text Streaming / Typing effect
  useEffect(() => {
    setDisplayedText("");
    let charIndex = 0;
    const streamSpeed = 10; // milliseconds
    const charsPerStep = 4; // streams 4 characters per step for smooth rapid reading
    
    const timer = setInterval(() => {
      if (charIndex < textToType.length) {
        setDisplayedText(textToType.substring(0, charIndex + charsPerStep));
        charIndex += charsPerStep;
      } else {
        setDisplayedText(textToType); // Ensure final exact text is set
        clearInterval(timer);
      }
    }, streamSpeed);

    return () => clearInterval(timer);
  }, [textToType]);

  return (
    <div className="card" style={{ position: "relative", overflow: "hidden" }}>
      {/* Decorative neon corner grid lines */}
      <div style={{
        position: "absolute",
        top: 0,
        right: 0,
        width: 60,
        height: 60,
        backgroundImage: "radial-gradient(var(--accent-cyan-glow) 1px, transparent 1px)",
        backgroundSize: "8px 8px",
        opacity: 0.5,
        pointerEvents: "none"
      }}></div>

      <div className="card-title" style={{ justifyContent: "space-between", display: "flex", width: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg style={{ width: 18, height: 18, color: "var(--accent-cyan)", filter: "drop-shadow(0 0 4px var(--accent-cyan-glow))" }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 21l8.904-4.113M21 3L3 11.857l9.813 4.047L21 3z" />
          </svg>
          <span>AI Diagnostic Telemetry Copilot</span>
        </div>
        <span style={{ 
          fontFamily: "var(--font-mono)", 
          fontSize: 9, 
          color: explanations.patient_narrative?.includes("API KEY") ? "var(--severity-warning)" : "var(--accent-cyan)",
          background: explanations.patient_narrative?.includes("API KEY") ? "rgba(249, 115, 22, 0.1)" : "rgba(6, 182, 212, 0.1)",
          padding: "2px 6px",
          borderRadius: 3,
          border: explanations.patient_narrative?.includes("API KEY") ? "1px solid rgba(249, 115, 22, 0.2)" : "1px solid rgba(6, 182, 212, 0.2)"
        }}>
          {explanations.patient_narrative?.includes("API KEY") ? "OFFLINE FALLBACK" : "GPT-4o MINI ACTIVE"}
        </span>
      </div>

      {/* Mode Workspace controls */}
      <div className="workspace-controls" style={{ marginTop: 12 }}>
        <span style={{ fontSize: 11, color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
          AUDIENCE PERSPECTIVE SELECTOR
        </span>
        <div className="workspace-modes">
          <button 
            className={`mode-tab ${activeTab === "patient" ? "active" : ""}`}
            onClick={() => setActiveTab("patient")}
            style={{ fontSize: 11, padding: "5px 10px" }}
          >
            PATIENT COMPANION
          </button>
          <button 
            className={`mode-tab ${activeTab === "clinician" ? "active" : ""}`}
            onClick={() => setActiveTab("clinician")}
            style={{ fontSize: 11, padding: "5px 10px" }}
          >
            CLINICIAN DIAGNOSTICS
          </button>
        </div>
      </div>

      {/* Typing streamed output container */}
      <div 
        className="copilot-text-box"
        style={{
          fontFamily: activeTab === "clinician" ? "var(--font-mono)" : "var(--font-sans)",
          fontSize: activeTab === "clinician" ? "12.5px" : "13.5px",
          color: activeTab === "clinician" ? "var(--text-primary)" : "var(--text-secondary)"
        }}
      >
        {/* Animated green blinking terminal prompt for clinician tab */}
        {activeTab === "clinician" && (
          <span style={{ color: "var(--accent-cyan)", marginRight: 6 }}>&gt;</span>
        )}
        
        {displayedText}
        
        {/* Blinking cursor */}
        <span style={{
          display: "inline-block",
          width: "6px",
          height: "12px",
          background: "var(--accent-cyan)",
          marginLeft: "4px",
          animation: "pulse-opacity 1s infinite",
          verticalAlign: "middle"
        }}></span>
      </div>

      {/* Actionable recommendations panel */}
      <div style={{ marginTop: 20 }}>
        <div style={{ 
          fontFamily: "var(--font-mono)", 
          fontSize: 11, 
          color: "var(--text-secondary)",
          marginBottom: 10,
          borderBottom: "1px solid var(--card-border)",
          paddingBottom: 6
        }}>
          LLM ACTIONABLE RECOMMENDATIONS
        </div>
        
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
          {recommendations.map((rec, idx) => (
            <li 
              key={idx}
              className="copilot-rec-item"
              onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--accent-cyan-glow)"}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(6, 182, 212, 0.12)"}
            >
              <span style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                color: "var(--accent-cyan)",
                background: "rgba(6, 182, 212, 0.15)",
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                textAlign: "center",
                lineHeight: "20px"
              }}>
                {idx + 1}
              </span>
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default AICopilot;
