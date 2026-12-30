"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);
  // Light mode shows an open fawn eye; dark mode a sleeping one.
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);
  const next = theme === "dark" ? "light" : "dark";
  const toggle = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  };
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      <img src="/eye-open.webp" alt="" className={`theme-eye${theme === "dark" ? "" : " is-on"}`} />
      <img src="/eye-closed.webp" alt="" className={`theme-eye${theme === "dark" ? " is-on" : ""}`} />
    </button>
  );
}
