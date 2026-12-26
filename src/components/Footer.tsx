const NAV_LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/ather8" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ather-sayed" },
  { label: "Email", href: "mailto:athersayed8@gmail.com" },
];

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

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line/15 mt-12">
      <div className="container-sheet py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <BrandMark />
            <div>
              <p className="text-sm font-semibold text-ink">Ather Sayed</p>
              <p className="font-mono text-xs text-ink-faint tracking-[0.06em]">
                AI & Full-Stack Engineer
              </p>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs tracking-[0.08em] uppercase text-ink-faint hover:text-ink transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social links */}
          <div className="flex gap-4">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="font-mono text-xs tracking-[0.08em] uppercase text-ink-dim hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-10 pt-6 border-t border-line/10">
          <p className="font-mono text-[11px] text-ink-faint tracking-[0.04em]">
            © {year} Ather Sayed. Built with React, TypeScript &amp; Tailwind.
          </p>
          <a
            href="#top"
            className="font-mono text-[11px] tracking-[0.08em] uppercase text-ink-faint hover:text-ink transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}