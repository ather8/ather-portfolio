const CONTRIBUTIONS = [
  {
    number: "01",
    title: "Model Layer & MCP Integration",
    detail: "Implemented the model layer with native tool calling and an MCP tool loop; moved MCP tool servers into the engine and served them over streamable HTTP.",
    tags: ["Python", "Tool Calling", "MCP", "Streamable HTTP"],
  },
  {
    number: "02",
    title: "Safety & Privacy Layers",
    detail: "Implemented masking for email addresses, phone numbers, and passport numbers, alongside price and language checks on answers and identity checks.",
    tags: ["Privacy", "Validation", "Guardrails"],
  },
  {
    number: "03",
    title: "Evaluation Infrastructure",
    detail: "Built an evaluation runner with automatic graders and a side-by-side review page, and prepared its 56 sales-email evaluation cases.",
    tags: ["Evaluation", "Automatic Grading", "Review UI"],
  },
  {
    number: "04",
    title: "Dashboard & User Management",
    detail: "Built a new React and TypeScript dashboard, and added email sign-in, invitations, and user management.",
    tags: ["React", "TypeScript", "Authentication"],
  },
];

const FLOW = ["Request", "Permissions", "Privacy", "Model & tools", "Guard", "Reply"];

export default function Experience() {
  return (
    <section id="experience" className="section-space">
      <div className="container-sheet">
        <p className="eyebrow mb-3">02 / Experience</p>
        <div className="sheet-rule" />
        <article className="panel rounded-3xl overflow-hidden">
          <div className="p-6 sm:p-9 lg:p-11 border-b border-line/15">
            <div className="flex flex-wrap items-start justify-between gap-5 mb-8">
              <div>
                <p className="sheet-tag mb-3">CURRENT ROLE · OCT 2026 — PRESENT</p>
                <h2 className="text-3xl sm:text-4xl font-semibold mb-2">AI Specialist <span className="text-ink-faint font-normal">/ Intern</span></h2>
                <p className="text-ink-dim">Memphis Tours · Egypt</p>
              </div>
              <span className="rounded-full border border-accent/35 bg-accent/10 px-3 py-1.5 text-[10px] font-mono uppercase tracking-[.12em] accent-text">Two-person engineering team</span>
            </div>
            <p className="text-ink-dim leading-relaxed max-w-3xl">Contributed to the company's <strong className="text-ink font-medium">Unified AI Engine</strong>, a shared Python engine behind its AI agents. My work has focused on four engineering areas:</p>
          </div>
          <div className="grid md:grid-cols-2">
            {CONTRIBUTIONS.map((item, index) => (
              <div key={item.number} className={`p-6 sm:p-8 ${index % 2 === 0 ? "md:border-r" : ""} ${index < 2 ? "md:border-b" : ""} border-line/15`}>
                <p className="font-mono text-xs accent-text mb-4">CONTRIBUTION / {item.number}</p>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-sm text-ink-dim leading-relaxed mb-5">{item.detail}</p>
                <div className="flex flex-wrap gap-2">{item.tags.map((tag) => <span key={tag} className="rounded-full border border-line/20 px-2.5 py-1 text-[10px] font-mono text-ink-faint">{tag}</span>)}</div>
              </div>
            ))}
          </div>
          <div className="p-6 sm:p-9 lg:p-11 border-t border-line/15">
            <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-9">
              <div>
                <p className="sheet-tag mb-3">ADDITIONAL WORKFLOWS</p>
                <h3 className="text-2xl font-semibold mb-4">Supporting sales workflows</h3>
                <ul className="space-y-4">
                  <li><p className="text-sm font-medium text-ink mb-1">Sales email profile</p><p className="text-sm text-ink-dim leading-relaxed">A profile used to shape a sales email draft, keeping the output aligned with the intended voice and context.</p></li>
                  <li><p className="text-sm font-medium text-ink mb-1">Itinerary lookup</p><p className="text-sm text-ink-dim leading-relaxed">A lookup flow that checks the website first and falls back to the database when needed.</p></li>
                </ul>
              </div>
              <div>
                <p className="sheet-tag mb-3">CONCEPTUAL REQUEST FLOW</p>
                <h3 className="text-2xl font-semibold mb-5">A guarded path from request to reply</h3>
                <div className="flex flex-wrap items-center gap-2" aria-label="Conceptual flow: request, permissions, privacy, model and tools, guard, reply">
                  {FLOW.map((step, index) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="flow-step rounded-lg px-3 py-2 text-xs sm:text-sm text-ink">{step}</span>
                      {index < FLOW.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-ink-faint mt-4">Simplified conceptual illustration; it does not represent ownership of the original pipeline orchestration.</p>
              </div>
            </div>
          </div>
          <div className="px-6 sm:px-9 py-4 bg-bg-panel-2/60 border-t border-line/15 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-ink-faint">Internal company work · No public demo or source code</p>
            <p className="text-xs amber-text">Shared work · Individual contributions identified above</p>
          </div>
        </article>
        <article className="mt-8 border-l-2 border-accent/50 pl-5 py-1 max-w-3xl">
          <p className="sheet-tag mb-2">INDEPENDENT TECHNICAL SPECIALIZATION · DEC 2025 — PRESENT</p>
          <h3 className="text-lg font-semibold mb-2">Machine Learning & Full-Stack Development</h3>
          <p className="text-sm text-ink-dim leading-relaxed">Focused study and independent project development across machine learning, deep learning, backend engineering, and full-stack applications. Completed coursework and certificates from Stanford, DeepLearning.AI, IBM, Meta, KodeKloud, and the Digital Egypt Youth Program.</p>
        </article>
      </div>
    </section>
  );
}
