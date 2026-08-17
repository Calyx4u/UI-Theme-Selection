"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Theme = "light" | "dark";
export type Language = "en" | "th";
type Settings = { theme: Theme; language: Language };
type SettingsContextValue = Settings & {
  setTheme: (theme: Theme) => void;
  setLanguage: (language: Language) => void;
  resetSettings: () => void;
};

const STORAGE_KEY = "app-settings";
const DEFAULT_SETTINGS: Settings = { theme: "light", language: "en" };
const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

function isSettings(value: unknown): value is Settings {
  if (!value || typeof value !== "object") return false;
  const settings = value as Partial<Settings>;
  return (settings.theme === "light" || settings.theme === "dark") &&
    (settings.language === "en" || settings.language === "th");
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isSettings(parsed)) {
          // Client storage is intentionally loaded after hydration.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setSettings(parsed);
        }
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHasLoaded(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
    document.documentElement.lang = settings.language;
    if (!hasLoaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [hasLoaded, settings]);

  const setTheme = (theme: Theme) => setSettings((current) => ({ ...current, theme }));
  const setLanguage = (language: Language) => setSettings((current) => ({ ...current, language }));
  const resetSettings = () => setSettings(DEFAULT_SETTINGS);

  return (
    <SettingsContext.Provider value={{ ...settings, setTheme, setLanguage, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error("useSettings must be used inside SettingsProvider");
  return context;
}
