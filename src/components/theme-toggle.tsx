"use client";

import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); }
    catch { /* The chosen theme still applies in this tab. */ }
  }

  return (
    <button
      onClick={toggle}
      className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      type="button"
    >
      <span className="hidden dark:inline"><Sun className="h-4 w-4" /><span className="sr-only">切换到日间模式</span></span>
      <span className="dark:hidden"><Moon className="h-4 w-4" /><span className="sr-only">切换到夜间模式</span></span>
    </button>
  );
}
