"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="fixed top-1/2 right-5 z-[9999] flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#112032] shadow-lg dark:bg-[#112032] dark:text-white"
      aria-label="Toggle theme"
    >
      <Sun size={22} className="block dark:hidden" />
      <Moon size={22} className="hidden dark:block" />
    </button>
  );
}
