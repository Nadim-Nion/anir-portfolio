import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { menu } from "../data/profile";
import { Theme } from "./Theme";
export function Header() {
  const [open, set] = useState(false),
    [active, select] = useState("Home");
  useEffect(() => {
    function track() {
      select(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 3
          ? "Contact"
          : menu
              .filter(
                (n) =>
                  document
                    .getElementById(n.toLowerCase())!
                    .getBoundingClientRect().top <=
                  innerHeight * 0.32,
              )
              .pop() || "Home",
      );
    }
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") set(false);
    }
    track();
    addEventListener("scroll", track);
    addEventListener("keydown", close);
    return () => {
      removeEventListener("scroll", track);
      removeEventListener("keydown", close);
    };
  }, []);
  return (
    <header>
      <div className="wrap flex items-center justify-between gap-4">
        <a className="brand" href="#home" onClick={() => set(false)}>
          AC<span>.</span>
        </a>
        <nav className={open ? "open" : ""}>
          {menu.map((n) => (
            <a
              key={n}
              aria-current={active === n ? "location" : undefined}
              onClick={() => set(false)}
              href={"#" + n.toLowerCase()}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="flex gap-2">
          <Theme />
          <button
            className="icon lg:hidden!"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
