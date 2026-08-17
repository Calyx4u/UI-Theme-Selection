"use client";

import { useSettings, type Language, type Theme } from "../context/SettingsContext";

type Option<T extends string> = { value: T; label: string; icon: string };

function SegmentedControl<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: Option<T>[]; onChange: (value: T) => void;
}) {
  return (
    <div className="setting-group">
      <p className="setting-label">{label}</p>
      <div className="segmented-control" role="group" aria-label={label}>
        {options.map((option) => (
          <button key={option.value} type="button" className={value === option.value ? "segment active" : "segment"}
            aria-pressed={value === option.value} onClick={() => onChange(option.value)}>
            <span aria-hidden="true">{option.icon}</span>{option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SettingsPanel() {
  const { theme, language, setTheme, setLanguage, resetSettings } = useSettings();
  const en = language === "en";
  const themeOptions: Option<Theme>[] = [
    { value: "light", label: en ? "Light" : "สว่าง", icon: "☀" },
    { value: "dark", label: en ? "Dark" : "มืด", icon: "☾" },
  ];
  const languageOptions: Option<Language>[] = [
    { value: "en", label: "English", icon: "EN" },
    { value: "th", label: "ภาษาไทย", icon: "TH" },
  ];
  return (
    <section className="panel settings-panel" aria-labelledby="settings-title">
      <div className="panel-heading"><div><p className="panel-kicker">{en ? "CUSTOMIZE" : "ปรับแต่ง"}</p>
        <h2 id="settings-title">{en ? "Settings" : "การตั้งค่า"}</h2></div><span className="panel-number">01</span></div>
      <SegmentedControl label={en ? "Appearance" : "ธีม"} value={theme} options={themeOptions} onChange={setTheme} />
      <SegmentedControl label={en ? "Language" : "ภาษา"} value={language} options={languageOptions} onChange={setLanguage} />
      <button type="button" className="reset-button" onClick={resetSettings}><span aria-hidden="true">↺</span>
        {en ? "Reset to defaults" : "รีเซ็ตเป็นค่าเริ่มต้น"}</button>
    </section>
  );
}
