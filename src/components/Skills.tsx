type SkillCategory = { number: string; title: string; intro: string; skills: string[] };

const CATEGORIES: SkillCategory[] = [
  { number: "01", title: "Languages", intro: "Programming and data", skills: ["Python", "TypeScript", "JavaScript", "SQL", "PHP"] },
  { number: "02", title: "AI & Machine Learning", intro: "Models, retrieval and evaluation", skills: ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "OpenCV", "LLMs / RAG", "LangGraph", "Embeddings", "NLP", "LLM guardrails & evaluation"] },
  { number: "03", title: "Backend & APIs", intro: "Services and data access", skills: ["FastAPI", "Django / DRF", "REST APIs", "PostgreSQL", "pgvector", "MySQL", "Node.js"] },
  { number: "04", title: "Frontend", intro: "Interfaces and product delivery", skills: ["React", "Vite", "Next.js", "Tailwind CSS", "Responsive UI"] },
  { number: "05", title: "Engineering Tools", intro: "Development and delivery", skills: ["Git", "Docker", "Linux", "pytest", "CI/CD", "ONNX Runtime", "MCP"] },
];

export default function Skills() {
  return (
    <section id="skills" className="section-space">
      <div className="container-sheet">
        <p className="eyebrow mb-3">04 / Technical toolkit</p>
        <div className="sheet-rule" />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <h2 className="text-3xl sm:text-4xl font-semibold">Tools I use to <span className="accent-text">ship.</span></h2>
          <p className="text-sm text-ink-dim max-w-md">A practical toolkit spanning applied AI, backend systems, and user-facing applications.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map((category) => (
            <article key={category.number} className="panel rounded-2xl p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3 mb-5">
                <div><p className="sheet-tag mb-2">{category.intro}</p><h3 className="text-lg font-semibold">{category.title}</h3></div>
                <span className="font-mono text-xs accent-text">{category.number}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => <span key={skill} className="rounded-full border border-line/20 bg-bg-panel-2/60 px-3 py-1.5 text-xs text-ink-dim">{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
