"use client";

import { useEffect, useState } from "react";

export default function ThemePicker() {
  const [theme, setTheme] = useState<"gelap" | "sedang">("gelap");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="theme-picker" aria-label="Pilih tingkat gelap">
      <span>Latar</span>
      <button
        className={theme === "gelap" ? "on" : ""}
        title="Gelap #252525"
        aria-label="Latar gelap"
        style={{ background: "#252525" }}
        onClick={() => setTheme("gelap")}
      />
      <button
        className={theme === "sedang" ? "on" : ""}
        title="Sedang #414141"
        aria-label="Latar sedang"
        style={{ background: "#414141" }}
        onClick={() => setTheme("sedang")}
      />
    </div>
  );
}
