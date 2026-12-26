const CAPABILITIES = [
  { code: "01", title: "AI & Retrieval Systems", desc: "RAG workflows, embeddings, model tool calling, agent orchestration, evaluation, and practical safety layers." },
  { code: "02", title: "Backend Engineering", desc: "Python services, REST APIs, authentication, permissions, data access, and reliable integration boundaries." },
  { code: "03", title: "Product Interfaces", desc: "React and TypeScript applications that make complex workflows understandable and usable." },
];

export default function About() {
  return (
    <section id="about" className="section-space">
      <div className="container-sheet">
        <p className="eyebrow mb-3">01 / About</p>
        <div className="sheet-rule" />
        <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-12 lg:gap-20">
          <div>
            <h2 className="text-3xl sm:text-4xl leading-tight font-semibold mb-6">Engineering across the <span className="accent-text">whole stack.</span></h2>
            <p className="text-ink-dim leading-relaxed mb-5">I'm an engineer focused on building complete software products: from data and model workflows to APIs, access control, and the interface people use every day.</p>
            <p className="text-ink-dim leading-relaxed mb-5">At Memphis Tours, I contribute to the Unified AI Engine in a two-person team, working on model and MCP integration, safety layers, evaluation tooling, and a React/TypeScript dashboard.</p>
            <p className="text-ink-dim leading-relaxed">Alongside that work, I build independent applications and AI systems to deepen my skills in backend architecture, machine learning, retrieval, and full-stack delivery.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            {CAPABILITIES.map((cap) => (
              <article key={cap.code} className="panel rounded-2xl p-5 flex flex-col gap-5">
                <span className="font-mono text-xs accent-text">{cap.code} / CAPABILITY</span>
                <div>
                  <h3 className="text-base font-semibold mb-3">{cap.title}</h3>
                  <p className="text-sm text-ink-dim leading-relaxed">{cap.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
