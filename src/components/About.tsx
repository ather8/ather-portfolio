const CAPABILITIES = [
  {
    code: "FS",
    title: "Full-Stack Delivery",
    desc: "React/TypeScript frontends wired to real backends — auth, RBAC, databases, deployment — not just UI mockups.",
  },
  {
    code: "BE",
    title: "Backend & Systems",
    desc: "API design, role-based access control, data pipelines — built for systems that run in production, not demos.",
  },
  {
    code: "AI",
    title: "Applied ML/AI",
    desc: "LLM guardrails, embeddings classifiers, forecasting (XGBoost) and fraud detection, wired into real products and evaluated honestly.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="container-sheet">
        <p className="eyebrow mb-3">03 / About</p>
        <div className="sheet-rule" />

        <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-12 md:gap-16">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-ink leading-snug mb-6">
              I build systems people actually&nbsp;use&nbsp;—
              <br className="hidden md:block" />
              not just proof-of-concepts.
            </h2>
            <p className="text-ink-dim leading-relaxed mb-4">
              I build end-to-end AI and full-stack applications, from data and
              model workflows to APIs, authentication, databases, and user
              interfaces. My independent work includes a citation-backed
              Agentic RAG Assistant, a restaurant platform with demand
              forecasting, a clinic system, and a fraud-scoring application.
            </p>
            <p className="text-ink-dim leading-relaxed mb-4">
              Since October 2026, I've been an AI Specialist intern at Memphis
              Tours, contributing to the Unified AI Engine in a two-person team.
              My work spans model and MCP integration, privacy and safety
              checks, evaluation tooling, and a React/TypeScript dashboard. The
              engineering principle I value most: model output should be
              bounded by explicit application rules.
            </p>
            <p className="text-ink-dim leading-relaxed">
              I care about the full lifecycle: data modeling, access control,
              API design, frontend polish, and deployment. I'd rather ship one
              thing that works end-to-end than ten things that only work on my
              machine.
            </p>
          </div>

          <div className="grid gap-4 content-start">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className="rounded-xl border border-line/20 bg-bg-panel p-5 flex flex-col gap-3"
              >
                <span className="font-mono text-xs text-accent tracking-[0.1em]">
                  {cap.code}
                </span>
                <h3 className="text-sm font-semibold text-ink">{cap.title}</h3>
                <p className="text-[13px] text-ink-faint leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
