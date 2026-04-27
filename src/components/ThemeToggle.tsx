"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  // We need to wait until mounted to render the UI matching the theme
  // to avoid hydration mismatch.
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-9 h-9 p-2 opacity-0" />; // Placeholder with same dimensions
  }

  return (
    <button
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      className="p-2 rounded-full bg-amber-200/50 hover:bg-amber-300 transition-colors text-amber-900 border border-amber-300 flex items-center justify-center relative overflow-hidden group shadow-sm"
      aria-label="Toggle theme"
    >
      {resolvedTheme === "light" ? (
        <Moon className="h-5 w-5 transition-transform group-hover:-rotate-12 group-hover:scale-110" />
      ) : (
        <Sun className="h-5 w-5 transition-transform group-hover:rotate-45 group-hover:scale-110" />
      )}
    </button>
  );
}
