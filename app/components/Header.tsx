"use client";

import { useSettings } from "../context/SettingsContext";

export function Header() {
  const { language, theme } = useSettings();
  const isEnglish = language === "en";
  return (
    <header className="header">
      <div className="brand-mark" aria-hidden="true"><span>{theme === "light" ? "☀" : "☾"}</span></div>
      <div>
        <p className="eyebrow">{isEnglish ? "AURORA SETTINGS" : "การตั้งค่าออโรร่า"}</p>
        <h1>{isEnglish ? "Welcome" : "ยินดีต้อนรับ"}</h1>
        <p className="header-copy">{isEnglish ? "Shape your screen, your way." : "ปรับหน้าจอให้เป็นสไตล์ของคุณ"}</p>
      </div>
    </header>
  );
}
