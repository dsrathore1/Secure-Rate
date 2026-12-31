
"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";

export default function Topbar() {
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <header className="glass p-5 flex items-center justify-between gap-4">
      <div>
        <h2 className="text-xl font-semibold">Overview</h2>
        <p className="text-sm text-(--muted) mt-1">
          Monitor your API security and traffic.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleTheme}
          disabled={!mounted}
          aria-label="Toggle color theme"
          title="Toggle theme"
          className="glass glass-hover p-3 rounded-xl text-(--primary) disabled:opacity-50 transition-all duration-300 ease-in-out"
        >
          {mounted && theme === "dark" ? (
            <Sun size={20} />
          ) : (
            <Moon size={20} />
          )}
        </button>

        <div className="text-sm text-(--muted) hidden sm:block">
          SecureRate Admin
        </div>
      </div>
    </header>
  );
}
