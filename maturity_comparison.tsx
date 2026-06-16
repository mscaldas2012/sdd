import { useState } from "react";

const levels = [
  { id: "l1", level: "Level 1", name: "Exploratory AI Development", aka: "Vibe coding", color: { header: "#be123c", light: "#fff1f2", border: "#fecdd3", text: "#881337" } },
  { id: "l2", level: "Level 2", name: "AI Operational Literacy", aka: "In situ skills", color: { header: "#b45309", light: "#fffbeb", border: "#fde68a", text: "#78350f" } },
  { id: "l3", level: "Level 3", name: "Spec-Driven AI Development", aka: "e.g. OpenSpec", color: { header: "#1d4ed8", light: "#eff6ff", border: "#bfdbfe", text: "#1e3a8a" } },
  { id: "l4", level: "Level 4", name: "Governed AI Engineering", aka: "e.g. SpecKit", color: { header: "#0f766e", light: "#f0fdfa", border: "#99f6e4", text: "#134e4a" } },
  { id: "l5", level: "Level 5", name: "AI-Orchestrated Delivery", aka: "e.g. BMAD", color: { header: "#6d28d9", light: "#f5f3ff", border: "#ddd6fe", text: "#4c1d95" } },
];

const characteristics = [
  {
    category: "Process",
    rows: [
      { aspect: "Workflow style", l1: "Fully ad-hoc — prompt and hope", l2: "Intentional but informal — developer-defined conventions", l3: "Lightweight structured — propose → apply → archive", l4: "Phase-gated — approve before proceeding", l5: "Multi-agent agile — specialized roles, formal handoffs" },
      { aspect: "Planning before coding", l1: "None", l2: "Minimal — developer may sketch intent informally", l3: "Spec delta written before implementation", l4: "Full spec + plan + task list before any code", l5: "Full artifact chain: brief → PRD → architecture → stories → tasks" },
      { aspect: "Human review gates", l1: "None", l2: "None — developer reviews output ad-hoc", l3: "None enforced — fluid iteration", l4: "Approve / reject at each phase transition", l5: "Quality gate at every agent handoff" },
      { aspect: "Iteration style", l1: "Uncontrolled — regenerate until acceptable", l2: "Guided — context files steer iteration", l3: "Controlled — spec anchors the change", l4: "Constrained — constitution + gates limit drift", l5: "Orchestrated — agents validate each other" },
    ],
  },
  {
    category: "Context & Memory",
    rows: [
      { aspect: "Persistent AI context", l1: "None — session-only memory", l2: "Developer-crafted: CLAUDE.md, custom instructions, prompt libraries", l3: "Spec files in repo serve as persistent memory", l4: "Spec + plan + tasks + constitution all persist in repo", l5: "Full artifact chain + agent persona configs persist" },
      { aspect: "Context engineering", l1: "Absent — prompt quality depends on mood", l2: "Manual — developer curates and maintains context files", l3: "Semi-automated — framework generates and archives specs", l4: "Automated — AI generates spec, plan, tasks from single input", l5: "Fully automated — each agent produces structured artifacts for the next" },
      { aspect: "Spec drift risk", l1: "Total — no spec exists", l2: "High — context files can go stale", l3: "Medium — archive discipline reduces drift", l4: "Low — gates block progress if spec is incomplete", l5: "Very low — agents cross-check artifacts at every gate" },
    ],
  },
  {
    category: "AI Behaviour",
    rows: [
      { aspect: "AI role", l1: "Code writer — unconstrained", l2: "Guided assistant — shaped by developer's context files", l3: "Spec executor — constrained by delta spec", l4: "Constrained executor — spec + constitution enforced", l5: "Specialized agent — distinct persona per phase" },
      { aspect: "AI entropy control", l1: "None", l2: "Low — context files reduce hallucination range", l3: "Moderate — specs constrain scope", l4: "Strong — constitution checks + phase gates", l5: "Strongest — agents audit each other's outputs" },
      { aspect: "Output consistency", l1: "Unpredictable session to session", l2: "More consistent — context files stabilize style", l3: "Consistent within a change cycle", l4: "High — gated phases enforce coherence", l5: "Highest — governed by artifact contracts" },
    ],
  },
  {
    category: "Team & Scale",
    rows: [
      { aspect: "Best team size", l1: "Solo — experimenters", l2: "Solo or small team", l3: "Solo or small team on mature codebase", l4: "Solo or pair on greenfield features", l5: "Small to large teams, enterprise" },
      { aspect: "Codebase fit", l1: "Any — no structure required", l2: "Any — developer adapts context files", l3: "Brownfield-first — delta-driven design", l4: "Greenfield-oriented", l5: "Both — scale-adaptive" },
      { aspect: "Role separation", l1: "None", l2: "None — developer wears all hats", l3: "None — single developer + AI", l4: "None — but phases simulate role discipline", l5: "Full — analyst, PM, architect, dev, QA, scrum master" },
      { aspect: "Collaboration support", l1: "None", l2: "Low — context files are personal", l3: "Medium — shared spec files in repo", l4: "Good — shared artifact chain in repo", l5: "Excellent — mirrors real agile team structure" },
    ],
  },
  {
    category: "Tools",
    rows: [
      { aspect: "Primary tools", l1: "ChatGPT, Claude.ai, Copilot autocomplete, Gemini", l2: "Cursor, Windsurf, Claude Code, GitHub Copilot Chat", l3: "OpenSpec, custom spec folders + slash commands", l4: "SpecKit, Aider with conventions", l5: "BMAD, CrewAI, AutoGen, LangGraph" },
      { aspect: "Context / memory tools", l1: "None", l2: "CLAUDE.md, .cursorrules, Windsurf Memories, AGENTS.md, prompt snippet libraries", l3: "openspec/specs/ folder, change folders, archived deltas", l4: "spec.md, plan.md, tasks.md, constitution.md in repo", l5: "Agent persona YAML, workflow configs, artifact contracts" },
      { aspect: "IDE integration", l1: "Chat interfaces — browser or plugin", l2: "Cursor, Windsurf, VS Code + Copilot, JetBrains AI", l3: "Any IDE + CLI commands", l4: "Any IDE + CLI phase commands", l5: "CLI orchestration + any IDE for dev agent" },
      { aspect: "Emerging standards", l1: "—", l2: "AGENTS.md (emerging cross-tool standard for context files)", l3: "OpenSpec folder convention", l4: "SpecKit constitution pattern", l5: "Multi-agent orchestration frameworks (OpenAI Swarm, BMAD)" },
    ],
  },
  {
    category: "Human Skills",
    rows: [
      { aspect: "Primary developer skill", l1: "Basic prompting — trial and error", l2: "Context architecture — knowing what to put in CLAUDE.md and why", l3: "Spec writing — expressing intent precisely enough for AI execution", l4: "Process discipline — enforcing gates, reviewing AI artifacts critically", l5: "Agent orchestration — designing agent roles, handoffs, and quality contracts" },
      { aspect: "Critical mindset shift", l1: "\"AI writes code for me\"", l2: "\"I engineer the context AI works in\"", l3: "\"Specs are the source of truth, not the code\"", l4: "\"Process prevents entropy — I govern the AI\"", l5: "\"I direct an AI team, not a single assistant\"" },
      { aspect: "Learning investment", l1: "Hours — just start prompting", l2: "Days to weeks — learning CLAUDE.md patterns, prompt libraries", l3: "Weeks — spec writing discipline, framework commands", l4: "Weeks to months — phase discipline, TDD, constitution design", l5: "Months — agent design, workflow orchestration, governance" },
      { aspect: "Failure mode if skill is absent", l1: "Unusable output, wasted time", l2: "Context files drift and become noise", l3: "Specs too vague — AI ignores them and reverts to vibe coding", l4: "Gates rubber-stamped — process theater without real review", l5: "Agent loops, conflicting outputs, runaway token costs" },
      { aspect: "Cognitive load on developer", l1: "Low to start, high frustration when output is wrong", l2: "Medium — maintaining context files across projects", l3: "Medium — writing good specs is harder than it looks", l4: "High — reviewing AI-generated plans critically requires deep domain knowledge", l5: "Very high initially, lower once agent configs are stable" },
    ],
  },
  {
    category: "Tradeoffs",
    rows: [
      { aspect: "Overhead", l1: "None", l2: "Low — maintaining context files", l3: "Low-medium — one folder per change", l4: "Medium — spec + plan + tasks per feature", l5: "High — full artifact chain per project" },
      { aspect: "Learning curve", l1: "None", l2: "Low — CLAUDE.md conventions", l3: "Low-medium — framework commands + folder conventions", l4: "Medium — phase commands, constitution, TDD", l5: "Steep — agent configs, YAML, persona management" },
      { aspect: "Speed to first output", l1: "Fastest", l2: "Fast", l3: "Medium", l4: "Slower — planning before code", l5: "Slowest — full planning cycle required" },
      { aspect: "Predictability vs flexibility", l1: "Maximum flexibility, zero predictability", l2: "More predictable, still flexible", l3: "Balanced — flexible within spec bounds", l4: "Leans predictable — gates reduce flexibility", l5: "Maximum predictability, minimum flexibility" },
      { aspect: "Solo developer fit", l1: "Excellent", l2: "Excellent", l3: "Good", l4: "Good", l5: "Poor — overhead exceeds benefit for solo work" },
    ],
  },
  {
    category: "Metrics",
    rows: [
      { aspect: "Primary success signal", l1: "\"It works\" — subjective, session-by-session", l2: "Fewer regeneration cycles per task", l3: "Spec-to-implementation alignment rate", l4: "Gate pass rate on first review; rework frequency", l5: "Defect escape rate; agent handoff success rate" },
      { aspect: "Output quality measure", l1: "Manual eyeballing", l2: "Reduction in prompt retries; style consistency across sessions", l3: "% of implemented features traceable to a spec delta", l4: "AI-generated defect rate vs human-written baseline", l5: "QA agent catch rate; cross-agent consistency score" },
      { aspect: "Process health signal", l1: "None", l2: "Staleness of CLAUDE.md — last updated vs last used", l3: "% of changes archived vs abandoned mid-implementation", l4: "Phase gate approval time; reject rate per gate", l5: "Artifact chain completeness rate; token cost per story point" },
      { aspect: "Productivity measure", l1: "Features shipped per session (highly variable)", l2: "Reduction in context re-establishment time across sessions", l3: "Cycle time per change (propose to archive)", l4: "Spec-to-code cycle time; stories completed per sprint", l5: "Throughput per agent-hour; cost per delivered story" },
      { aspect: "Readiness to level up", l1: "Developer frustrated by inconsistency → start CLAUDE.md", l2: "Context files stable, team asks 'how do we share this?' → L3", l3: "Spec deltas feel natural, team wants enforcement → L4", l4: "Gates routinely pass, team wants to parallelize work → L5", l5: "Token costs manageable, delivery predictable → consider L6" },
    ],
  },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState("Process");
  const section = characteristics.find(c => c.category === activeCategory);

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 1100, margin: "0 auto", padding: "16px" }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1e293b", marginBottom: 4 }}>AI-Driven Development — Maturity Model Characteristics</h2>
      <p style={{ fontSize: 12, color: "#64748b", marginBottom: 16 }}>Five levels from exploratory vibe coding to AI-orchestrated delivery systems</p>

      <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
        {characteristics.map(c => (
          <button key={c.category} onClick={() => setActiveCategory(c.category)} style={{
            padding: "6px 14px", borderRadius: 6, border: "none", cursor: "pointer",
            fontWeight: 600, fontSize: 12,
            background: activeCategory === c.category ? "#334155" : "#e2e8f0",
            color: activeCategory === c.category ? "#fff" : "#475569",
            transition: "all 0.15s",
          }}>
            {c.category}
          </button>
        ))}
      </div>

      <div style={{ overflowX: "auto", borderRadius: 10, border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr>
              <th style={{ padding: "10px 12px", background: "#334155", color: "#fff", textAlign: "left", fontWeight: 600, minWidth: 140, borderRight: "1px solid #475569" }}>
                {activeCategory}
              </th>
              {levels.map((l, i) => (
                <th key={l.id} style={{
                  padding: "8px 10px", background: l.color.header, color: "#fff",
                  textAlign: "center", fontWeight: 700, fontSize: 11, minWidth: 155,
                  borderRight: i < levels.length - 1 ? "1px solid rgba(255,255,255,0.15)" : "none",
                  lineHeight: 1.4,
                }}>
                  <div style={{ fontSize: 10, fontWeight: 500, opacity: 0.85 }}>{l.level}</div>
                  <div>{l.name}</div>
                  <div style={{ fontSize: 10, fontWeight: 400, opacity: 0.75, marginTop: 2 }}>{l.aka}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {section.rows.map((row, i) => (
              <tr key={row.aspect} style={{ background: i % 2 === 0 ? "#fff" : "#f8fafc" }}>
                <td style={{ padding: "9px 12px", fontWeight: 600, color: "#334155", borderRight: "1px solid #e2e8f0", borderBottom: "1px solid #f1f5f9", verticalAlign: "top", lineHeight: 1.4 }}>
                  {row.aspect}
                </td>
                {levels.map((l, li) => (
                  <td key={l.id} style={{
                    padding: "9px 10px", color: "#1e293b",
                    background: i % 2 === 0 ? "#fff" : "#f8fafc",
                    borderRight: li < levels.length - 1 ? "1px solid #e2e8f0" : "none",
                    borderBottom: "1px solid #f1f5f9",
                    verticalAlign: "top", lineHeight: 1.5,
                  }}>
                    {row[l.id]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
        {levels.map(l => (
          <div key={l.id} style={{
            display: "flex", alignItems: "center", gap: 6,
            padding: "4px 10px", borderRadius: 20,
            background: l.color.light, border: `1px solid ${l.color.border}`,
            fontSize: 11, color: l.color.text, fontWeight: 500,
          }}>
            <span style={{ fontWeight: 700 }}>{l.level}</span>
            <span>{l.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
