"use client";

import { useSettings } from "../context/SettingsContext";

export function PreviewCard() {
  const { theme, language } = useSettings();
  const en = language === "en";
  return (
    <section className="panel preview-panel" aria-labelledby="preview-title">
      <div className="panel-heading"><div><p className="panel-kicker">{en ? "LIVE VIEW" : "ตัวอย่างสด"}</p>
        <h2 id="preview-title">{en ? "Preview" : "ตัวอย่าง"}</h2></div>
        <span className="live-badge"><span aria-hidden="true" /> LIVE</span></div>
      <div className="preview-card">
        <div className="preview-topline"><span className="mini-logo">A</span><span>{en ? "Aurora space" : "พื้นที่ออโรร่า"}</span></div>
        <div className="message-block"><span className="quote-mark" aria-hidden="true">“</span>
          <p>{en ? "This is your preference preview." : "นี่คือหน้าตัวอย่างการตั้งค่า"}</p></div>
        <dl className="preference-list">
          <div><dt>{en ? "Current theme" : "ธีมปัจจุบัน"}</dt><dd><span className={`theme-swatch ${theme}`} aria-hidden="true" />
            {theme === "light" ? (en ? "Light" : "สว่าง") : (en ? "Dark" : "มืด")}</dd></div>
          <div><dt>{en ? "Current language" : "ภาษาปัจจุบัน"}</dt><dd>{language === "en" ? "EN · English" : "TH · ภาษาไทย"}</dd></div>
        </dl>
      </div>
    </section>
  );
}
