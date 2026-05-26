import React, { useRef } from "react";

function UploadBox({ setFile, preview }) {
  const fileInputRef = useRef(null);

  const handleContainerClick = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      setFile(files[0]);
    }
  };

  return (
    <div>
      {preview ? (
        <div className="preview-container">
          <img src={preview} alt="MRI axial scan preview" className="preview-img" />
          <div className="preview-grid"></div>
          {/* Scientific crosshair indicators */}
          <div style={{ position: "absolute", inset: 0, border: "1px solid rgba(6, 182, 212, 0.15)", pointerEvents: "none" }}>
            <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, borderTop: "1px dashed rgba(6, 182, 212, 0.2)" }}></div>
            <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, borderLeft: "1px dashed rgba(6, 182, 212, 0.2)" }}></div>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              fileInputRef.current?.click();
            }}
            style={{
              position: "absolute",
              bottom: 12,
              right: 12,
              width: "auto",
              padding: "6px 12px",
              fontSize: 11,
              fontFamily: "var(--font-mono)",
              background: "rgba(0,0,0,0.8)",
              borderColor: "var(--card-border)",
              boxShadow: "none"
            }}
          >
            CHANGE SCAN
          </button>
        </div>
      ) : (
        <div 
          className="upload-dropzone"
          onClick={handleContainerClick}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <svg className="upload-icon" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v12m0 0l-3-3m3 3l3-3m-9-6a9 9 0 1118 0z" />
          </svg>
          <div className="upload-text">
            <p>Drag & drop axial brain MRI here, or <span>browse</span></p>
            <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 6 }}>
              Supports T1, T2 structural scans (JPEG, PNG)
            </p>
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
          }
        }}
        style={{ display: "none" }}
      />
    </div>
  );
}

export default UploadBox;