import { useState } from "react";

const levels = [
  {
    id: "l1", level: "Level 1", name: "Exploratory AI Development", aka: "Vibe coding",
    color: { header: "#be123c", light: "#fff1f2", border: "#fecdd3", text: "#881337" },
    summary: "Ad-hoc chat interfaces and autocomplete. No persistent context, no process.",
    tools: [
      { name: "ChatGPT", type: "Chat interface", vendor: "OpenAI", note: "The original vibe coding interface. Browser-based, session-only memory.", tags: ["Chat"] },
      { name: "Claude.ai", type: "Chat interface", vendor: "Anthropic", note: "Conversational AI with strong coding ability. Projects add light memory but no workflow.", tags: ["Chat"] },
      { name: "Gemini", type: "Chat interface", vendor: "Google", note: "Google's chat AI with 1M token context window — useful for large file dumps but no structure.", tags: ["Chat"] },
      { name: "GitHub Copilot (autocomplete)", type: "IDE plugin", vendor: "GitHub / Microsoft", note: "Inline autocomplete — the original AI coding assistant. Reactive, not agentic.", tags: ["IDE", "Autocomplete"] },
      { name: "Tabnine", type: "IDE plugin", vendor: "Tabnine", note: "Privacy-focused autocomplete. On-prem option makes it viable in regulated environments.", tags: ["IDE", "Autocomplete"] },
      { name: "Replit AI", type: "Browser IDE", vendor: "Replit", note: "Beginner-friendly browser coding environment with AI. Popular for rapid prototyping.", tags: ["IDE", "Chat"] },
    ],
  },
  {
    id: "l2", level: "Level 2", name: "AI Operational Literacy", aka: "In situ skills",
    color: { header: "#b45309", light: "#fffbeb", border: "#fde68a", text: "#78350f" },
    summary: "Developer builds persistent context: CLAUDE.md, .cursorrules, AGENTS.md, prompt libraries. IDE becomes the workspace.",
    tools: [
      { name: "Cursor", type: "Agentic IDE", vendor: "Anysphere", note: "VS Code fork with .cursorrules for persistent AI context. Largest AI IDE by market share ($2B ARR). Cursor 3 adds Agents Window for parallel multi-agent execution.", tags: ["IDE", "Context Files"] },
      { name: "Windsurf", type: "Agentic IDE", vendor: "Cognition (formerly Codeium)", note: "Cascade agent + Windsurf Memories for persistent context. Acquired by Cognition (Devin) Dec 2025. Cascade Hooks enforce coding standards pre/post action.", tags: ["IDE", "Context Files", "Agent"] },
      { name: "Claude Code", type: "CLI agent", vendor: "Anthropic", note: "Terminal-based agentic coding. Native CLAUDE.md support — the reference implementation for context file discipline. 87.6% SWE-bench Verified (Opus 4.7).", tags: ["CLI", "Context Files", "Agent"] },
      { name: "GitHub Copilot Chat", type: "IDE plugin", vendor: "GitHub / Microsoft", note: "Conversational Copilot inside VS Code / JetBrains. Supports custom instructions at repo level.", tags: ["IDE", "Chat"] },
      { name: "JetBrains AI", type: "IDE plugin", vendor: "JetBrains", note: "Planning mode added 2025. Native integration across IntelliJ, PyCharm, WebStorm.", tags: ["IDE"] },
      { name: "Zed", type: "Agentic IDE", vendor: "Zed Industries", note: "High-performance editor with built-in AI and AGENTS.md support. Growing adoption in 2025–26.", tags: ["IDE", "Context Files"] },
      { name: "AGENTS.md standard", type: "Convention", vendor: "Community", note: "Emerging cross-tool standard for context files — equivalent to CLAUDE.md but readable by any compatible agent.", tags: ["Standard", "Context Files"] },
    ],
  },
  {
    id: "l3", level: "Level 3", name: "Spec-Driven AI Development", aka: "Lightweight SDD",
    color: { header: "#1d4ed8", light: "#eff6ff", border: "#bfdbfe", text: "#1e3a8a" },
    summary: "Specs become persistent memory. Propose → Apply → Archive. Change folders in repo. Brownfield-first.",
    tools: [
      { name: "OpenSpec", type: "SDD framework", vendor: "Open source", note: "The reference L3 tool. Propose → Apply → Archive. ~250-line spec deltas. Brownfield-first. TypeScript/npm CLI.", tags: ["Framework", "CLI"] },
      { name: "Kiro", type: "Agentic IDE", vendor: "AWS", note: "AWS's spec-driven agentic IDE. Spec-first workflow built into the editor. Agent hooks run autonomously in background. Steering files for persistent context. Strong L3→L4 bridge.", tags: ["IDE", "SDD", "Agent"] },
      { name: "RPI workflow", type: "Convention", vendor: "Community", note: "Research → Plan → Implement. Lightweight spec-driven pattern used without formal tooling. Common in Claude Code and Cursor workflows.", tags: ["Convention"] },
      { name: "DeepLearning.AI SDD Course", type: "Training", vendor: "DeepLearning.AI", note: "Formal training on spec-driven development with coding agents. Covers constitution writing, plan-implement-verify loops, legacy codebase intro.", tags: ["Training"] },
    ],
  },
  {
    id: "l4", level: "Level 4", name: "Governed AI Engineering", aka: "Phase-gated SDD",
    color: { header: "#0f766e", light: "#f0fdfa", border: "#99f6e4", text: "#134e4a" },
    summary: "Phase gates, constitution enforcement, TDD mandated. Human review checkpoints before AI proceeds.",
    tools: [
      { name: "SpecKit", type: "SDD framework", vendor: "GitHub / Open source", note: "The reference L4 tool. /specify → /plan → /tasks → /implement. Constitution enforced. TDD mandated. Phase gates with approve/reject. Python CLI.", tags: ["Framework", "CLI"] },
      { name: "Kiro (advanced)", type: "Agentic IDE", vendor: "AWS", note: "Kiro's spec + hook system bridges L3→L4. Agent hooks enforce pre/post-action rules similar to constitution checks. Background agents execute autonomously against specs.", tags: ["IDE", "SDD"] },
      { name: "Augment Code", type: "Enterprise AI platform", vendor: "Augment Code", note: "Context Engine for deep codebase understanding + Auggie agent. Pairs well with SpecKit for governance layer on top of context-aware generation.", tags: ["Enterprise", "Agent"] },
      { name: "Aider", type: "CLI agent", vendor: "Open source", note: "Git-native CLI coding agent. Works well with hand-crafted conventions and constitution-style CONVENTIONS.md files.", tags: ["CLI", "Open source"] },
      { name: "Amp", type: "Agentic coding tool", vendor: "Sourcegraph (spun out 2025)", note: "Sourcegraph spun out Amp as standalone in 2025. Deep codebase search + agentic coding. Enterprise-grade context for large repos.", tags: ["Enterprise", "Agent"] },
    ],
  },
  {
    id: "l5", level: "Level 5", name: "AI-Orchestrated Delivery", aka: "Multi-agent SDD",
    color: { header: "#6d28d9", light: "#f5f3ff", border: "#ddd6fe", text: "#4c1d95" },
    summary: "Specialized agent teams with defined roles. Artifact chain as source of truth. Quality gates at every handoff.",
    tools: [
      { name: "BMAD", type: "Multi-agent framework", vendor: "Open source", note: "The reference L5 tool. Analyst → PM → Architect → Dev → QA. Full artifact chain. Scale-adaptive. .customize.yaml for agent overrides.", tags: ["Framework", "Multi-agent"] },
      { name: "Devin / Windsurf 2.0", type: "Autonomous agent + IDE", vendor: "Cognition", note: "Devin pioneered fully autonomous AI engineering. Windsurf 2.0 integrates Devin Cloud + Agent Command Center (Kanban for agent sessions) + Spaces for task bundling. Proto-L5 for solo developers.", tags: ["Autonomous", "Multi-agent", "IDE"] },
      { name: "GitHub Copilot Agent Mode", type: "Platform agent", vendor: "GitHub / Microsoft", note: "Copilot coding agents embedded in GitHub platform. Connects issues and specs to autonomous code generation. Issue-driven development at scale.", tags: ["Platform", "Agent"] },
      { name: "CrewAI", type: "Agent orchestration framework", vendor: "CrewAI", note: "Python framework for orchestrating AI agent crews with defined roles. Popular for building custom BMAD-style workflows.", tags: ["Framework", "Multi-agent", "Open source"] },
      { name: "AutoGen", type: "Agent orchestration framework", vendor: "Microsoft Research", note: "Multi-agent conversation framework. Used for building custom orchestration pipelines with role-defined agents.", tags: ["Framework", "Multi-agent", "Open source"] },
      { name: "LangGraph", type: "Agent workflow engine", vendor: "LangChain", note: "Graph-based agent orchestration. Enables deterministic workflow execution — agents don't decide phases, the graph does. Strong for governance-critical workflows.", tags: ["Framework", "Multi-agent"] },
      { name: "OpenAI Codex (cloud)", type: "Cloud coding agent", vendor: "OpenAI", note: "Cloud-based autonomous coding agent. Runs tasks in sandboxed environment, opens PRs. Positioned between L5 and L6.", tags: ["Cloud", "Autonomous"] },
    ],
  },
  {
    id: "l6", level: "Level 6", name: "Autonomous AI Systems", aka: "Horizon (3–10 years)",
    color: { header: "#0f172a", light: "#f8fafc", border: "#cbd5e1", text: "#0f172a" },
    summary: "AI self-initiates, self-corrects, self-heals. Humans govern policy and handle exceptions only.",
    tools: [
      { name: "Devin (fully autonomous)", type: "Autonomous SWE agent", vendor: "Cognition", note: "90%+ SWE-bench Verified (Devin 3, early 2026). Runs in cloud sandbox, opens PRs, self-corrects. Closest production system to L6 for narrow, well-scoped tasks.", tags: ["Autonomous", "Proto-L6"] },
      { name: "Dependabot / Renovate Bot", type: "Autonomous dependency agent", vendor: "GitHub / Mend", note: "Already fully autonomous for dependency updates. The clearest existing L6 pattern — narrow task, well-defined rules, autonomous PR creation.", tags: ["Autonomous", "Production-ready"] },
      { name: "GitHub Copilot Autofix", type: "Autonomous security agent", vendor: "GitHub", note: "Autonomous security vulnerability detection and fix suggestion. Early L6 for security remediation.", tags: ["Autonomous", "Security"] },
      { name: "SWE-agent", type: "Research agent", vendor: "Princeton NLP", note: "Academic autonomous coding agent. Benchmark reference. Demonstrates L6 capability on well-defined GitHub issues.", tags: ["Research", "Autonomous"] },
      { name: "PagerDuty AI Runbooks", type: "Semi-autonomous incident response", vendor: "PagerDuty", note: "AI-assisted runbooks that suggest remediation steps. Semi-autonomous today — proto-L6 for incident response.", tags: ["Ops", "Proto-L6"] },
    ],
  },
];

const tagColors = {
  "Chat": "#3b82f6", "IDE": "#7c3aed", "Autocomplete": "#64748b", "CLI": "#0f766e",
  "Context Files": "#b45309", "Agent": "#6d28d9", "Framework": "#dc2626", "Multi-agent": "#9333ea",
  "SDD": "#1d4ed8", "Enterprise": "#0369a1", "Platform": "#0e7490", "Autonomous": "#991b1b",
  "Open source": "#15803d", "Convention": "#78716c", "Standard": "#78716c", "Training": "#0891b2",
  "Research": "#7c3aed", "Ops": "#b45309", "Proto-L6": "#dc2626", "Production-ready": "#15803d",
  "Security": "#be123c", "Cloud": "#0369a1",
};

const Tag = ({ label }) => (
  <span style={{
    background: (tagColors[label] || "#64748b") + "18",
    color: tagColors[label] || "#64748b",
    border: `1px solid ${tagColors[label] || "#64748b"}33`,
    borderRadius: 20, padding: "1px 8px", fontSize: 10, fontWeight: 600,
  }}>{label}</span>
);

export default function App() {
  const [activeLevel, setActiveLevel] = useState("l1");
  const [filter, setFilter] = useState("All");

  const level = levels.find(l => l.id === activeLevel);
  const allTags = ["All", ...Array.from(new Set(level.tools.flatMap(t => t.tags)))];
  const filtered = filter === "All" ? level.tools : level.tools.filter(t => t.tags.includes(filter));

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 1000, margin: "0 auto", padding: 16 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1e293b", marginBottom: 4 }}>AI Development Tools Landscape</h2>
      <p style={{ fontSize: 12, color: "#64748b", marginBottom: 16 }}>All tools mapped to the 6-level maturity model. Updated May 2026.</p>

      {/* Level tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
        {levels.map(l => (
          <button key={l.id} onClick={() => { setActiveLevel(l.id); setFilter("All"); }} style={{
            padding: "6px 12px", borderRadius: 6, border: "none", cursor: "pointer",
            fontWeight: 600, fontSize: 11,
            background: activeLevel === l.id ? l.color.header : "#e2e8f0",
            color: activeLevel === l.id ? "#fff" : "#475569",
            transition: "all 0.15s",
          }}>
            {l.level}
          </button>
        ))}
      </div>

      {/* Level header */}
      <div style={{ background: level.color.header, borderRadius: 10, padding: "14px 18px", marginBottom: 16, color: "#fff" }}>
        <div style={{ fontSize: 10, opacity: 0.75, textTransform: "uppercase", letterSpacing: "0.06em" }}>{level.level} · {level.aka}</div>
        <div style={{ fontSize: 17, fontWeight: 700, marginTop: 2 }}>{level.name}</div>
        <div style={{ fontSize: 12, opacity: 0.85, marginTop: 6, lineHeight: 1.5 }}>{level.summary}</div>
        <div style={{ marginTop: 8, fontSize: 11, opacity: 0.7 }}>{level.tools.length} tools mapped</div>
      </div>

      {/* Tag filter */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
        {allTags.map(tag => (
          <button key={tag} onClick={() => setFilter(tag)} style={{
            padding: "4px 12px", borderRadius: 20, border: "none", cursor: "pointer",
            fontWeight: 600, fontSize: 11,
            background: filter === tag ? (tagColors[tag] || "#334155") : "#f1f5f9",
            color: filter === tag ? "#fff" : "#64748b",
          }}>{tag}</button>
        ))}
      </div>

      {/* Tool cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {filtered.map(tool => (
          <div key={tool.name} style={{
            background: "#fff", borderRadius: 10,
            border: `1px solid ${level.color.border}`,
            padding: "14px 16px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1e293b" }}>{tool.name}</div>
                <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 1 }}>{tool.vendor}</div>
              </div>
              <span style={{ background: level.color.light, color: level.color.text, borderRadius: 6, padding: "2px 8px", fontSize: 10, fontWeight: 600, whiteSpace: "nowrap", marginLeft: 8 }}>{tool.type}</span>
            </div>
            <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.6, marginBottom: 8 }}>{tool.note}</div>
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
              {tool.tags.map(tag => <Tag key={tag} label={tag} />)}
            </div>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <div style={{ marginTop: 16, fontSize: 11, color: "#94a3b8", lineHeight: 1.5 }}>
        Tool landscape as of May 2026. The market is moving fast — Cursor reached $2B ARR, Devin 3 hit 90%+ SWE-bench Verified, and Windsurf 2.0 merged Devin Cloud into the IDE. Expect significant shifts at L5→L6 over the next 12–18 months.
      </div>
    </div>
  );
}
