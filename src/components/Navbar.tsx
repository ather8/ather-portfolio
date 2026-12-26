import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const NAV_LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

function getInitialTheme(): "blueprint" | "diazo" {
  if (typeof document === "undefined") return "blueprint";
  return (document.documentElement.getAttribute("data-theme") as "blueprint" | "diazo") || "blueprint";
}

function ThemeToggle() {
  // local state here is just to re-render the label/aria — the actual
  // theme is applied straight to the DOM, not derived from this state.
  const [theme, setTheme] = useState<"blueprint" | "diazo">(getInitialTheme);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "diazo" || stored === "blueprint") {
      document.documentElement.setAttribute("data-theme", stored);
      setTheme(stored);
    }
  }, []);

  const toggle = () => {
    const next = theme === "blueprint" ? "diazo" : "blueprint";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  return (
    <button
      onClick={toggle}
      type="button"
      aria-label={`Switch to ${theme === "blueprint" ? "light" : "dark"} mode`}
      aria-pressed={theme === "diazo"}
      title={`Switch to ${theme === "blueprint" ? "light" : "dark"} mode`}
      className="inline-flex min-h-9 items-center gap-2 rounded-full border border-line/25 bg-bg-panel px-3 text-xs font-mono tracking-[0.08em] text-ink-dim transition-all hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {theme === "blueprint" ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
      <span>{theme === "blueprint" ? "LIGHT" : "DARK"}</span>
    </button>
  );
}

function BrandMark() {
  return (
    <div className="w-8 h-8 rounded-[3px] bg-[#0068D6] flex items-center justify-center shrink-0">
      <svg width="23" height="23" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M4.5 35 12.5 13 20.5 35M8 27.5h9"
          stroke="#F1F0E9"
          strokeWidth="4.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M41 16.5C39.3 14.2 37.2 13 34.7 13c-3.5 0-5.9 2.100-5.900 5.100 0 3.400 2.800 4.600 6.200 5.600 4.200 1.200 6.500 2.700 6.500 6.000C41.500 33.100 38.700 35 35 35c-2.800 0-5.200-1.100-7-3.100"
          stroke="#F1F0E9"
          strokeWidth="4.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/15 bg-bg/85 backdrop-blur">
      <div className="container-sheet flex items-center justify-between h-16">
        <a href="#top" className="flex items-center gap-3" aria-label="Home">
          <BrandMark />
          <span className="text-sm font-semibold text-ink hidden sm:inline">
            Ather Sayed
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs tracking-[0.1em] uppercase text-ink-dim hover:text-ink transition-colors"
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>

        {/* Mobile toggle button */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            type="button"
            className="w-9 h-9 rounded-md border border-line/25 bg-bg-panel flex items-center justify-center transition-colors hover:border-accent/50 hover:text-accent"
          >
            <span className="font-mono text-xs text-ink-dim">{open ? "X" : "≡"}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden border-t border-line/15 bg-bg-panel px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-mono text-xs tracking-[0.1em] uppercase text-ink-dim hover:text-ink transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}