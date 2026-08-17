"use client";

import { Header } from "./components/Header";
import { PreviewCard } from "./components/PreviewCard";
import { SettingsPanel } from "./components/SettingsPanel";
import { SettingsProvider, useSettings } from "./context/SettingsContext";

function SettingsApp() {
  const { language } = useSettings();
  return (
    <main className="app-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <section className="app-container">
        <Header />
        <div className="dashboard-grid">
          <SettingsPanel />
          <PreviewCard />
        </div>
        <p className="storage-note">
          <span className="status-dot" aria-hidden="true" />
          {language === "en"
            ? "Your preferences are saved automatically"
            : "บันทึกการตั้งค่าของคุณโดยอัตโนมัติ"}
        </p>
      </section>
    </main>
  );
}

export default function Home() {
  return (
    <SettingsProvider>
      <SettingsApp />
    </SettingsProvider>
  );
}
