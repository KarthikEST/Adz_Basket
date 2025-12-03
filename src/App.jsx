import React from "react";
import Header from "./components/layout/Header";
import SidebarMinimal from "./components/layout/SidebarMinimal";
import PageContainer from "./components/layout/PageContainer";
import RoutesIndex from "./routes";
import { useLocation } from "react-router-dom";

export default function App() {
  const location = useLocation();
  const isAuthPage = location.pathname.startsWith("/auth");

  if (isAuthPage) {
    return <RoutesIndex />;
  }

  return (
    <div style={{ minHeight: "100vh", background: "#F7F8FA" }}>
      <Header />
      <PageContainer>
        <SidebarMinimal />
        <div style={{ flex: 1 }}>
          <RoutesIndex />
        </div>
      </PageContainer>
    </div>
  );
}
