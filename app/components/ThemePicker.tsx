"use client";

import { useEffect, useState } from "react";

export default function ThemePicker() {
  const [theme, setTheme] = useState<"bright" | "dark">("bright");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="theme-picker" role="group" aria-label="Pilih tema">
      <span>Tema</span>
      <button
        type="button"
        className={theme === "bright" ? "on" : ""}
        aria-pressed={theme === "bright"}
        aria-label="Bright theme"
        title="Bright"
        onClick={() => setTheme("bright")}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      </button>
      <button
        type="button"
        className={theme === "dark" ? "on" : ""}
        aria-pressed={theme === "dark"}
        aria-label="Dark theme"
        title="Dark"
        onClick={() => setTheme("dark")}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
        </svg>
      </button>
    </div>
  );
}
