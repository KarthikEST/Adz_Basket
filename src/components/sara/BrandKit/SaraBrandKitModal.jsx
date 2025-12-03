import React, { useState } from "react";
import { useSaraStore } from "../../../stores/saraStore";

export default function SaraBrandKitModal({ onClose }) {
  const saveBrandKit = useSaraStore((s) => s.saveBrandKit);

  const [files, setFiles] = useState([]);
  const [brandName, setBrandName] = useState("");
  const [primaryColor, setPrimaryColor] = useState("#3B82F6");
  const [secondaryColors, setSecondaryColors] = useState(["#000000", "#000000", "#000000"]);
  const [fonts, setFonts] = useState("");
  const [styles, setStyles] = useState([]);
  const [tone, setTone] = useState("Professional");
  const [mandatory, setMandatory] = useState("");
  const [regions, setRegions] = useState("");
  const [rights, setRights] = useState(false);

  const styleOptions = [
    "Minimal",
    "Modern",
    "Premium",
    "Bold",
    "Festive",
    "Corporate",
    "Luxury",
    "Youthful"
  ];

  const toggleStyle = (item) => {
    if (styles.includes(item)) {
      setStyles(styles.filter((s) => s !== item));
    } else {
      setStyles([...styles, item]);
    }
  };

  const handleUploadClick = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleSave = async () => {
    if (!brandName.trim()) {
      alert("Brand name is required.");
      return;
    }
    if (!rights) {
      alert("Please confirm rights to use uploaded assets.");
      return;
    }

    await saveBrandKit({
      files,
      brandName,
      primaryColor,
      secondaryColors,
      fonts,
      styles,
      tone,
      mandatory,
      regions
    });

    onClose();
  };

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(15,23,42,0.45)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflowY: "auto",
      padding: "40px 0",
      zIndex: 1000
    }}>
      <div style={{
        width: 800,
        background: "#fff",
        borderRadius: 16,
        padding: 24,
        maxHeight: "90vh",
        overflowY: "auto"
      }}>

        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, alignItems: "center" }}>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>Brand Kit</h2>
          <button
            onClick={onClose}
            style={{
              border: "none",
              background: "transparent",
              fontSize: 28,
              cursor: "pointer",
              color: "#64748B",
              padding: 0,
              lineHeight: 1
            }}
          >
            ×
          </button>
        </div>

        <div style={{ color: "#64748B", marginBottom: 24, fontSize: 14 }}>
          Upload logos and fill brand preferences for consistent creatives
        </div>

        {/* Brand Assets */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 8 }}>Brand Assets</label>
          <div
            style={{
              border: "2px dashed #CBD5E1",
              borderRadius: 12,
              padding: 30,
              textAlign: "center",
              cursor: "pointer",
              transition: "border-color 0.2s"
            }}
            onClick={() => document.getElementById("brandFiles").click()}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = "#7C3AED"}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = "#CBD5E1"}
          >
            <div style={{ fontSize: 24, marginBottom: 8 }}>⬆</div>
            <div style={{ fontWeight: 500, marginBottom: 4 }}>Drop files here or click to upload</div>
            <div style={{ fontSize: 12, color: "#94A3B8" }}>PNG, JPG, SVG up to 5MB each (max 5 files)</div>
          </div>

          <input
            id="brandFiles"
            type="file"
            multiple
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleUploadClick}
          />

          {files.length > 0 && (
            <ul style={{ marginTop: 12, paddingLeft: 20, fontSize: 14 }}>
              {files.map((f, i) => (
                <li key={i} style={{ marginBottom: 4, color: "#475569" }}>{f.name}</li>
              ))}
            </ul>
          )}
        </div>

        {/* Brand Name */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 8 }}>Brand Name *</label>
          <input
            type="text"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            placeholder="Enter your brand name"
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 10,
              border: "1px solid #E2E8F0",
              fontSize: 14
            }}
          />
        </div>

        {/* Brand Colors */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 8 }}>Brand Colors</label>

          {/* Primary */}
          <div style={{ marginTop: 12 }}>
            <div style={{ fontSize: 14, marginBottom: 6, color: "#475569" }}>Primary Color *</div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <input
                type="color"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                style={{ width: 50, height: 40, border: "1px solid #E2E8F0", borderRadius: 8, cursor: "pointer" }}
              />
              <input
                type="text"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                style={{
                  padding: 8,
                  borderRadius: 8,
                  border: "1px solid #E2E8F0",
                  fontSize: 14,
                  width: 100
                }}
              />
            </div>
          </div>

          {/* Secondary Colors */}
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 14, marginBottom: 6, color: "#475569" }}>Secondary Colors</div>
            <div style={{ display: "flex", gap: 12 }}>
              {secondaryColors.map((c, i) => (
                <div key={i} style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <input
                    type="color"
                    value={c}
                    onChange={(e) => {
                      const arr = [...secondaryColors];
                      arr[i] = e.target.value;
                      setSecondaryColors(arr);
                    }}
                    style={{ width: 40, height: 40, border: "1px solid #E2E8F0", borderRadius: 8, cursor: "pointer" }}
                  />
                  <input
                    type="text"
                    value={c}
                    onChange={(e) => {
                      const arr = [...secondaryColors];
                      arr[i] = e.target.value;
                      setSecondaryColors(arr);
                    }}
                    style={{
                      padding: 8,
                      borderRadius: 8,
                      border: "1px solid #E2E8F0",
                      width: 90,
                      fontSize: 13
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Preferred Fonts */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 8 }}>Preferred Fonts</label>
          <input
            type="text"
            value={fonts}
            onChange={(e) => setFonts(e.target.value)}
            placeholder="e.g., Montserrat, Poppins, Arial"
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 10,
              border: "1px solid #E2E8F0",
              fontSize: 14
            }}
          />
        </div>

        {/* Style Preferences */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 8 }}>Style Preferences</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {styleOptions.map((opt) => (
              <div
                key={opt}
                onClick={() => toggleStyle(opt)}
                style={{
                  padding: "8px 16px",
                  borderRadius: 20,
                  border: "1px solid #CBD5E1",
                  background: styles.includes(opt) ? "#EEF2FF" : "#fff",
                  color: styles.includes(opt) ? "#7C3AED" : "#475569",
                  cursor: "pointer",
                  fontSize: 14,
                  fontWeight: styles.includes(opt) ? 500 : 400,
                  transition: "all 0.15s"
                }}
              >
                {opt}
              </div>
            ))}
          </div>
        </div>

        {/* Tone */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 8 }}>Tone</label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 10,
              border: "1px solid #E2E8F0",
              fontSize: 14,
              cursor: "pointer"
            }}
          >
            <option>Professional</option>
            <option>Friendly</option>
            <option>Bold</option>
            <option>Luxury</option>
            <option>Minimal</option>
            <option>Playful</option>
          </select>
        </div>

        {/* Mandatory Elements */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 8 }}>Mandatory Elements</label>
          <textarea
            value={mandatory}
            onChange={(e) => setMandatory(e.target.value)}
            placeholder="e.g., slogan: 'Fuel Your Power', legal disclaimers, required icons"
            style={{
              width: "100%",
              minHeight: 80,
              padding: 10,
              borderRadius: 10,
              border: "1px solid #E2E8F0",
              fontSize: 14,
              fontFamily: "inherit",
              resize: "vertical"
            }}
          />
        </div>

        {/* Regions */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontWeight: 600, fontSize: 14, display: "block", marginBottom: 8 }}>Region/Cultural Preferences</label>
          <input
            type="text"
            value={regions}
            onChange={(e) => setRegions(e.target.value)}
            placeholder="e.g., APAC, North America, Europe"
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 10,
              border: "1px solid #E2E8F0",
              fontSize: 14
            }}
          />
        </div>

        {/* Rights Confirmation */}
        <div style={{ marginBottom: 24 }}>
          <label style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={rights}
              onChange={(e) => setRights(e.target.checked)}
              style={{ width: 16, height: 16, cursor: "pointer" }}
            />
            <span style={{ marginLeft: 8, fontSize: 14, color: "#475569" }}>
              I confirm I have rights to use the uploaded assets for advertising purposes
            </span>
          </label>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
          <button
            onClick={onClose}
            style={{
              padding: "10px 20px",
              borderRadius: 10,
              border: "1px solid #E2E8F0",
              background: "#fff",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 500
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{
              padding: "10px 20px",
              background: "#3B82F6",
              color: "#fff",
              border: "none",
              borderRadius: 10,
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 500
            }}
          >
            Save Brand Kit
          </button>
        </div>

      </div>
    </div>
  );
}
