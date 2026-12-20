import { Moon, Sun } from "lucide-react";
import { useLayoutEffect, useState } from "react";
export function Theme() {
  const [dark, set] = useState(() => localStorage.theme === "dark");
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.theme = dark ? "dark" : "light";
  }, [dark]);
  return (
    <button
      className="icon"
      aria-label={dark ? "Use day mode" : "Use night mode"}
      onClick={() => set(!dark)}
    >
      {dark ? <Sun /> : <Moon />}
    </button>
  );
}
