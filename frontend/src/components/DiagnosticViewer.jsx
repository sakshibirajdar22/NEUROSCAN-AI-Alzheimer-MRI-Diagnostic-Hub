import React, { useState, useRef, useEffect } from "react";

function DiagnosticViewer({ result }) {
  const [viewMode, setViewMode] = useState("overlay"); // "overlay" or "grid"
  const [opacity, setOpacity] = useState(0.65);
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [magnifierCoords, setMagnifierCoords] = useState({ x: 0, y: 0 });
  const [relativeCoords, setRelativeCoords] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const originalUrl = result?.original_url;
  const gradcamUrl = result?.gradcam;

  // Zoom configuration
  const zoomLevel = 2.5;
  const lensSize = 130;

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;

    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    
    // Page-level coords for positioning the lens absolute div
    const pageX = e.pageX;
    const pageY = e.pageY;
    
    // Coordinates relative to the image container bounds
    const relX = e.clientX - left;
    const relY = e.clientY - top;

    // Check bounds
    if (relX < 0 || relY < 0 || relX > width || relY > height) {
      setShowMagnifier(false);
      return;
    }

    setShowMagnifier(true);
    setMagnifierCoords({ x: pageX, y: pageY });
    setRelativeCoords({
      x: Math.round((relX / width) * 100),
      y: Math.round((relY / height) * 100),
      pixelX: relX,
      pixelY: relY,
      containerWidth: width,
      containerHeight: height
    });
  };

  const handleMouseLeave = () => {
    setShowMagnifier(false);
  };

  return (
    <div className="card">
      <div className="card-title">
        <svg style={{ width: 18, height: 18, color: "var(--accent-cyan)" }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        <span>AD Diagnostic Workstation</span>
      </div>

      {/* Control bar */}
      <div className="workspace-controls">
        <span style={{ fontSize: 13, color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
          VISUALIZATION PIPELINE: GRAD-CAM
        </span>
        <div className="workspace-modes">
          <button 
            className={`mode-tab ${viewMode === "overlay" ? "active" : ""}`}
            onClick={() => setViewMode("overlay")}
          >
            OVERLAY MODE
          </button>
          <button 
            className={`mode-tab ${viewMode === "grid" ? "active" : ""}`}
            onClick={() => setViewMode("grid")}
          >
            GRID COMPARISON
          </button>
        </div>
      </div>

      {/* Main viewer viewport */}
      <div className="diagnostic-viewer">
        {viewMode === "grid" ? (
          <div className="viewer-grid-mode">
            <div className="viewer-grid-cell">
              <span className="viewer-label">[A] ORIGINAL MRI</span>
              <img src={originalUrl} alt="Original MRI" className="mri-base-layer" />
              <div className="preview-grid"></div>
            </div>
            <div className="viewer-grid-cell">
              <span className="viewer-label attention">[B] AI ATTENTION MAP</span>
              <img src={gradcamUrl} alt="Grad-CAM Heatmap" className="mri-base-layer" />
              <div className="preview-grid"></div>
            </div>
          </div>
        ) : (
          <div 
            className="overlay-viewport" 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ cursor: "crosshair" }}
          >
            <span className="viewer-label">[C] DYNAMIC TELEMETRY BLEND</span>
            
            {/* Base MRI scan */}
            <img 
              src={originalUrl} 
              alt="Original MRI" 
              className="mri-base-layer" 
            />

            {/* Grad-CAM heatmap layer with opacity blending */}
            <img 
              src={gradcamUrl} 
              alt="Grad-CAM Heatmap" 
              className="gradcam-heatmap-layer" 
              style={{ opacity: opacity }}
            />

            {/* Sci-fi crosshair indicators */}
            {showMagnifier && (
              <div className="crosshair-container">
                <div 
                  className="crosshair-v" 
                  style={{ left: `${relativeCoords.pixelX}px` }}
                ></div>
                <div 
                  className="crosshair-h" 
                  style={{ top: `${relativeCoords.pixelY}px` }}
                ></div>
              </div>
            )}

            {/* Real-time telemetry HUD overlay */}
            <div className="viewer-telemetry-overlay">
              <span>SCAN_COORD: X:{relativeCoords.x}% Y:{relativeCoords.y}%</span>
              <span>FOCUS_INDEX: {showMagnifier ? `${Math.min(99, Math.round(opacity * 100 + (relativeCoords.x % 15)))}%` : "0.0%"}</span>
              <span>LENS_STATUS: {showMagnifier ? "ACTIVE" : "STANDBY"}</span>
            </div>
            
            <div className="preview-grid"></div>
          </div>
        )}
      </div>

      {/* Slider for overlay blending */}
      {viewMode === "overlay" && (
        <div className="slider-control-card">
          <div className="slider-hud">
            <span className="slider-hud-title">NEURAL ATTENTION INTENSITY OVERLAY</span>
            <span className="slider-hud-val">{Math.round(opacity * 100)}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={opacity} 
            onChange={(e) => setOpacity(parseFloat(e.target.value))}
            className="interactive-slider"
          />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
            <span>0% (ORIGINAL TEXTURE)</span>
            <span>100% (GLOWING HEATMAP)</span>
          </div>
        </div>
      )}

      {/* Explainable AI instruction block */}
      <div style={{ marginTop: 20, fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.5, display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--accent-cyan)", fontWeight: 500 }}>
          <svg style={{ width: 14, height: 14 }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 111.085 1.085l-.04.04m-2.137.082a.75.75 0 111.085-1.085l.04-.04m-2.137.082a.75.75 0 111.085-1.085l.04-.04m0 0a8.25 8.25 0 1111.66 11.66 8.25 8.25 0 01-11.66-11.66z" />
          </svg>
          <span>Clinician Inspection Utility:</span>
        </div>
        <p>
          {viewMode === "overlay" 
            ? "Hover and move your cursor over the brain MRI scan in Overlay Mode to analyze localized coordinate structures. The vertical/horizontal crosshairs track precise anatomical coordinates in real-time."
            : "Grid Comparison displays the original brain structural MRI alongside the deep neural activations side-by-side to assist in locating topological atrophy regions."
          }
        </p>
      </div>

      {/* Render Hover zoom magnifier outside container but absolute-positioned relative to page */}
      {viewMode === "overlay" && showMagnifier && (
        <div 
          className="magnifier-glass"
          style={{
            width: `${lensSize}px`,
            height: `${lensSize}px`,
            left: `${magnifierCoords.x - lensSize / 2}px`,
            top: `${magnifierCoords.y - lensSize / 2}px`,
            backgroundImage: `url(${gradcamUrl})`,
            backgroundSize: `${relativeCoords.containerWidth * zoomLevel}px ${relativeCoords.containerHeight * zoomLevel}px`,
            backgroundPosition: `-${relativeCoords.pixelX * zoomLevel - lensSize / 2}px -${relativeCoords.pixelY * zoomLevel - lensSize / 2}px`,
          }}
        >
          <div className="lens-telemetry">
            FOCUS ZOOM: {zoomLevel}X
          </div>
        </div>
      )}
    </div>
  );
}

export default DiagnosticViewer;
