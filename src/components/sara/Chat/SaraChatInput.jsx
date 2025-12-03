import React, { useState } from "react";
import { useSaraStore } from "../../../stores/saraStore";

export default function SaraChatInput() {
  const [text, setText] = useState("");
  const send = useSaraStore((s) => s.sendMessage);
  const upload = useSaraStore((s) => s.uploadFile);

  const submit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await send(text);
    setText("");
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      upload(e.target.files);
      e.target.value = "";
    }
  };

  return (
    <form onSubmit={submit} style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <label style={{ cursor: "pointer" }}>
        <input
          type="file"
          multiple
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
        <div style={{
          padding: "8px 10px",
          background: "#F1F5F9",
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 18,
          transition: "all 0.15s"
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = "#E2E8F0"}
        onMouseLeave={(e) => e.currentTarget.style.background = "#F1F5F9"}
        >
          📎
        </div>
      </label>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask Sara to generate or update an image..."
        rows={1}
        style={{
          flex: 1,
          padding: 10,
          borderRadius: 10,
          border: "1px solid #E6EDF3",
          resize: "none",
          fontFamily: "inherit",
          fontSize: 14
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit(e);
          }
        }}
      />

      <button
        type="submit"
        disabled={!text.trim()}
        style={{
          background: text.trim() ? "linear-gradient(90deg,#7C3AED,#8B5CF6)" : "#E2E8F0",
          padding: "10px 14px",
          borderRadius: 10,
          border: "none",
          color: "#fff",
          cursor: text.trim() ? "pointer" : "not-allowed",
          fontSize: 16,
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        ➤
      </button>
    </form>
  );
}
