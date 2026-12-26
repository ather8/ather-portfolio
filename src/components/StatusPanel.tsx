type Item = { name: string; category: string; status: string; accent?: boolean };

const ITEMS: Item[] = [
  { name: "Agentic RAG Assistant", category: "AI / CAPSTONE", status: "REPOSITORY", accent: true },
  { name: "PizzaStore", category: "FULL-STACK", status: "DEPLOYED", accent: true },
  { name: "Clinic System", category: "FULL-STACK / PWA", status: "DEPLOYED", accent: true },
  { name: "FraudWatch AI", category: "APPLIED ML", status: "DEPLOYED", accent: true },
  { name: "Unified AI Engine", category: "MEMPHIS TOURS", status: "INTERNAL" },
];

export default function StatusPanel() {
  return (
    <div className="panel rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-line/15">
        <div><p className="sheet-tag mb-1">WORK / INDEX</p><p className="text-sm font-medium">Selected engineering work</p></div>
        <span className="rounded-full bg-accent/10 text-accent px-2.5 py-1 text-[11px] font-mono">2026</span>
      </div>
      <ul>
        {ITEMS.map((item, index) => (
          <li key={item.name} className={`px-5 py-4 flex items-center justify-between gap-4 ${index !== ITEMS.length - 1 ? "border-b border-line/10" : ""}`}>
            <div className="min-w-0"><p className="text-sm text-ink truncate">{item.name}</p><p className="text-[11px] font-mono text-ink-faint mt-1">{item.category}</p></div>
            <span className={`shrink-0 text-[11px] font-mono tracking-[.1em] ${item.accent ? "accent-text" : "amber-text"}`}>{item.status}</span>
          </li>
        ))}
      </ul>
      <div className="px-5 py-3 bg-bg-panel-2/50 border-t border-line/10 flex items-center justify-between">
        <span className="text-[11px] font-mono text-ink-faint">PUBLIC + INTERNAL WORK</span>
        <span className="text-[11px] font-mono text-ink-faint">05 ENTRIES</span>
      </div>
    </div>
  );
}
