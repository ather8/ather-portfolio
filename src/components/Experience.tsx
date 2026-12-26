type Role = {
  tag: string;
  title: string;
  company: string;
  location: string;
  range: string;
  current?: boolean;
  summary: string;
  points: string[];
  stack: string[];
};

const ROLES: Role[] = [
  {
    tag: "EX-01",
    title: "AI Specialist (Intern)",
    company: "Memphis Tours",
    location: "Egypt",
    range: "1 Oct 2026 — Present",
    current: true,
    summary:
      "Contributing to Memphis Tours' Unified AI Engine as part of a two-person engineering team. The engine provides shared capabilities for the company's AI agents.",
    points: [
      "Model layer & MCP integration: implemented native tool calling and an MCP tool loop; moved MCP tool servers into the engine and served them over streamable HTTP.",
      "Safety & privacy: implemented masking for email addresses, phone numbers, and passport numbers, alongside price and language checks on answers and identity checks.",
      "Evaluation infrastructure: built an evaluation runner with automatic graders and a side-by-side review page, and prepared 56 sales-email evaluation cases.",
      "React & TypeScript dashboard: built the dashboard and added email sign-in, invitations, and user management.",
    ],
    stack: ["Python", "MCP", "Tool Calling", "Evaluation", "React", "TypeScript"],
  },
  {
    tag: "EX-02",
    title: "Independent ML & Full-Stack Specialization",
    company: "Self-directed",
    location: "Cairo, Egypt",
    range: "Dec 2025 — Present",
    summary:
      "Full-time study and building after military service: 19 certifications and three deployed full-stack AI projects.",
    points: [
      "Machine Learning and Deep Learning coursework from Stanford, DeepLearning.AI, IBM and Meta.",
      "Shipped PizzaStore, Clinic System and FraudWatch AI end to end, from data and model training to containerized deployment.",
    ],
    stack: ["XGBoost", "PyTorch", "React", "Django", "Docker"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="container-sheet">
        <h2 className="eyebrow mb-3">02 / Experience</h2>
        <div className="sheet-rule" />

        <div className="relative max-w-3xl">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-line/25" />

          <ul className="flex flex-col gap-12">
            {ROLES.map((role) => (
              <li key={role.tag} className="relative pl-10">
                <span
                  className={`absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border bg-bg ${
                    role.current ? "border-accent" : "border-line/50"
                  }`}
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-1">
                  <h3 className="text-base font-semibold text-ink">
                    {role.title}
                  </h3>
                  <span className="font-mono text-[11px] tracking-[0.08em] text-ink-faint">
                    {role.range}
                  </span>
                </div>
                <p className="font-mono text-[11px] tracking-[0.06em] text-accent mb-3">
                  {role.company} · {role.location}
                </p>
                <p className="text-sm text-ink-dim leading-relaxed mb-3">
                  {role.summary}
                </p>
                <ul className="flex flex-col gap-2 mb-4">
                  {role.points.map((pt) => (
                    <li
                      key={pt}
                      className="text-[13px] text-ink-dim leading-relaxed pl-4 relative"
                    >
                      <span className="absolute left-0 text-ink-faint">›</span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {role.stack.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] tracking-[0.06em] uppercase text-ink-faint border border-line/20 px-2 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10">
          <a
            href="#projects"
            className="font-mono text-[11px] tracking-[0.1em] uppercase text-ink-dim hover:text-accent transition-colors"
          >
            See the Memphis Tours project case studies →
          </a>
        </p>
      </div>
    </section>
  );
}
