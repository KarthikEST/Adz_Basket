import React from "react";

export default function PageContainer({ children }) {
  return <div style={{ display: "flex", gap: 0 }}>{children}</div>;
}
