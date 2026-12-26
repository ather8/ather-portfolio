import StatusPanel from "./StatusPanel";

export default function Hero() {
  return (
    <section id="top" className="relative pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="container-sheet grid md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-16 items-center">
        {/* Left: intro */}
        <div>
          {/* Photo callout */}
          <div className="inline-flex flex-col items-start mb-8">
            <div className="relative w-28 h-28 rounded-xl border border-line/30 overflow-hidden">
              <img
                src="/ather-photo.jpg"
                alt="Ather Sayed"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <span className="font-mono text-[11px] tracking-[0.1em] text-ink-faint mt-1.5">
              AS-01
            </span>
          </div>

          <p className="eyebrow mb-3">
            AI & Full-Stack Engineer
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.05] font-semibold text-ink mb-6">
            Ather Sayed
          </h1>
          <p className="text-ink-dim text-base md:text-lg leading-relaxed max-w-lg mb-8">
            Currently an AI Specialist intern at Memphis Tours (since 1 October 2026). I build and ship full-stack
            systems with AI inside them — sales assistants, spam detection,
            restaurant and clinic platforms, fraud detection — not just
            prototypes.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="action-primary"
            >
              View Projects
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="action-secondary"
            >
              Résumé
            </a>
            <a
              href="https://github.com/ather8"
              target="_blank"
              rel="noopener noreferrer"
              className="action-secondary"
            >
              GitHub
            </a>
            <a
              href="#contact"
              className="action-secondary"
            >
              Contact
            </a>
          </div>

          {/* Quick stat row */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 lg:grid lg:grid-cols-[repeat(3,auto)] lg:justify-between lg:gap-x-5 mt-10 pt-8 border-t border-line/15">
            {[
              ["3", "Live apps"],
              ["64", "RAG eval questions"],
              ["48K", "Orders trained on"],
            ].map(([value, label]) => (
              <div key={label}>
                <div className="font-mono text-xl text-ink">{value}</div>
                <div className="text-xs text-ink-faint uppercase tracking-[0.08em]">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: status panel */}
        <div>
          <StatusPanel />
        </div>
      </div>
    </section>
  );
}
