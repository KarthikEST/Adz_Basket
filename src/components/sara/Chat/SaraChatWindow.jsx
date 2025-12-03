import React, { useEffect, useRef } from "react";
import { useSaraStore } from "../../../stores/saraStore";
import SaraUserBubble from "./SaraUserBubble";
import SaraAIBubble from "./SaraAIBubble";
import SaraImageBubble from "./SaraImageBubble";
import SaraChatInput from "./SaraChatInput";

export default function SaraChatWindow() {
  const { activeConv, loadMessages, messages } = useSaraStore();
  const scrollRef = useRef();

  useEffect(() => {
    if (activeConv) loadMessages(activeConv.id);
  }, [activeConv, loadMessages]);

  useEffect(() => {
    if (scrollRef.current)
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  if (!activeConv) {
    return (
      <div style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#F7F8FA"
      }}>
        <div style={{ textAlign: "center", maxWidth: 360 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>✨</div>
          <h3 style={{ margin: "0 0 8px 0", fontSize: 20, fontWeight: 700, color: "#0F172A" }}>
            Start a Creative Chat
          </h3>
          <p style={{ margin: 0, color: "#64748B", fontSize: 14, lineHeight: 1.6 }}>
            Click "New Creative" to begin generating creatives with Sara.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, height: "100%" }}>
      <div ref={scrollRef} style={{ flex: 1, padding: 20, overflowY: "auto", background: "#F7F8FA" }}>
        {!Array.isArray(messages) || messages.length === 0 ? (
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            color: "#94A3B8",
            flexDirection: "column",
            gap: 12
          }}>
            <div style={{ fontSize: 48 }}>✨</div>
            <div style={{ fontSize: 15 }}>Start chatting to generate creatives.</div>
          </div>
        ) : (
          messages.map((m) => {
            if (m.content?.image) return <SaraImageBubble key={m.id} msg={m} />;
            return m.role === "user"
              ? <SaraUserBubble key={m.id} msg={m} />
              : <SaraAIBubble key={m.id} msg={m} />;
          })
        )}
      </div>

      <div style={{ borderTop: "1px solid #EEF2F7", padding: 12, background: "#fff" }}>
        <SaraChatInput />
      </div>
    </div>
  );
}
