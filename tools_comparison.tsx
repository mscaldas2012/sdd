import { useState } from "react";

const data = {
  sections: [
    {
      label: "Functionality",
      rows: [
        { aspect: "Core workflow", openspec: "Propose → Apply → Archive", speckit: "Specify → Plan → Tasks → Implement", bmad: "Analyst → PM → Architect → Dev → QA" },
        { aspect: "Workflow style", openspec: "Fluid, action-based — update any artifact anytime", speckit: "Sequential, phase-gated — approve before proceeding", bmad: "Multi-agent agile — specialized roles with handoff contracts" },
        { aspect: "Spec approach", openspec: "Incremental spec deltas per change", speckit: "Full spec generated upfront per feature", bmad: "Full artifact chain: brief → PRD → architecture → stories → tasks" },
        { aspect: "Human review gates", openspec: "None enforced — fluid iteration", speckit: "Approve / reject at each phase transition", bmad: "Quality gate at every agent handoff" },
        { aspect: "AI agent model", openspec: "Single AI, guided by spec files", speckit: "Single AI, guided by phase commands", bmad: "Multiple specialized AI agents with distinct personas" },
        { aspect: "Test strategy", openspec: "Not enforced by framework", speckit: "TDD enforced — tests before implementation", bmad: "QA agent independently verifies each story" },
        { aspect: "Scale adaptability", openspec: "Designed for incremental brownfield changes", speckit: "Feature-level scope, greenfield-oriented", bmad: "Scale-adaptive: bug fix → enterprise project" },
        { aspect: "Spec size", openspec: "~250 lines per change", speckit: "Medium — spec + plan + tasks docs", bmad: "Large — full artifact chain per project" },
        { aspect: "Tooling", openspec: "TypeScript / npm CLI + slash commands", speckit: "Python CLI + bash scripts + slash commands", bmad: "YAML workflow configs + agent persona files" },
        { aspect: "Codebase fit", openspec: "Brownfield-first (existing codebases)", speckit: "Greenfield-oriented", bmad: "Both, scales to context" },
      ]
    },
    {
      label: "Pros",
      rows: [
        { aspect: "Adoption friction", openspec: "Very low — minimal process overhead", speckit: "Moderate — clear steps reduce ambiguity", bmad: "High — but thorough onboarding guides exist" },
        { aspect: "Flexibility", openspec: "High — no rigid gates, change anytime", speckit: "Medium — phase structure gives guardrails", bmad: "Low during execution — by design" },
        { aspect: "Traceability", openspec: "Good — archived deltas tell the change story", speckit: "Good — spec → plan → tasks are all persisted", bmad: "Excellent — full artifact chain is auditable" },
        { aspect: "Spec drift prevention", openspec: "Good — archive forces spec update on completion", speckit: "Good — spec reviewed before code is written", bmad: "Excellent — gates block progress if artifacts lag" },
        { aspect: "Team collaboration", openspec: "Easy — lightweight artifacts anyone can edit", speckit: "Good — clear phases reduce confusion on who does what", bmad: "Excellent — mirrors real agile team structure" },
        { aspect: "AI entropy control", openspec: "Moderate — specs constrain scope", speckit: "Strong — constitution checks + phase gates", bmad: "Strongest — agents check each other's work" },
        { aspect: "Speed to first output", openspec: "Fast — minimal setup", speckit: "Medium — spec + plan before any code", bmad: "Slow — full planning cycle before implementation" },
        { aspect: "Brownfield suitability", openspec: "Excellent — delta-first design", speckit: "Moderate — works but built greenfield-first", bmad: "Good — scale-adaptive handles existing codebases" },
      ]
    },
    {
      label: "Cons",
      rows: [
        { aspect: "Process discipline", openspec: "Low enforcement — relies on developer habit", speckit: "Moderate — gates help but single-agent limits", bmad: "Complex to set up and maintain correctly" },
        { aspect: "Overhead", openspec: "Low", speckit: "Medium — multiple docs per feature", bmad: "High — full artifact chain per project" },
        { aspect: "Scalability to large teams", openspec: "Limited — no role separation baked in", speckit: "Limited — single agent, no team structure", bmad: "Strong — built for team-scale delivery" },
        { aspect: "Learning curve", openspec: "Low", speckit: "Medium", bmad: "Steep — agent configs, YAML, persona management" },
        { aspect: "Greenfield suitability", openspec: "Moderate — works but not optimised for it", speckit: "Good", bmad: "Excellent" },
        { aspect: "Spec completeness risk", openspec: "Higher — short specs may miss edge cases", speckit: "Medium — spec reviewed but AI-generated", bmad: "Lower — multiple agents cross-check specs" },
        { aspect: "Tool lock-in", openspec: "Low — simple folder/file conventions", speckit: "Medium — depends on CLI and template structure", bmad: "Medium-high — YAML configs and persona files" },
        { aspect: "Solo developer fit", openspec: "Excellent", speckit: "Good", bmad: "Poor — overhead exceeds benefit for solo work" },
      ]
    }
  ]
};

const colors = {
  openspec: { bg: "bg-blue-50", header: "bg-blue-600", light: "bg-blue-100", text: "text-blue-900", border: "border-blue-200" },
  speckit:  { bg: "bg-teal-50",  header: "bg-teal-600",  light: "bg-teal-100",  text: "text-teal-900",  border: "border-teal-200" },
  bmad:     { bg: "bg-purple-50",header: "bg-purple-600",light: "bg-purple-100",text: "text-purple-900",border: "border-purple-200" },
};

const sectionColors = {
  Functionality: "bg-slate-700",
  Pros: "bg-emerald-700",
  Cons: "bg-rose-700",
};

export default function App() {
  const [active, setActive] = useState("Functionality");

  const section = data.sections.find(s => s.label === active);

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 900, margin: "0 auto", padding: "16px" }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1e293b", marginBottom: 4 }}>OpenSpec · SpecKit · BMAD</h2>
      <p style={{ fontSize: 12, color: "#64748b", marginBottom: 16 }}>Tool comparison across functionality, pros, and cons</p>

      {/* Tab bar */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {data.sections.map(s => (
          <button
            key={s.label}
            onClick={() => setActive(s.label)}
            style={{
              padding: "6px 18px",
              borderRadius: 6,
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 13,
              background: active === s.label
                ? s.label === "Pros" ? "#15803d" : s.label === "Cons" ? "#be123c" : "#334155"
                : "#e2e8f0",
              color: active === s.label ? "#fff" : "#475569",
              transition: "all 0.15s",
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div style={{ overflowX: "auto", borderRadius: 10, border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr>
              <th style={{ padding: "10px 14px", background: "#334155", color: "#fff", textAlign: "left", fontWeight: 600, width: "18%", borderRight: "1px solid #475569" }}>
                {active}
              </th>
              {["openspec", "speckit", "bmad"].map(tool => (
                <th key={tool} style={{
                  padding: "10px 14px",
                  background: colors[tool].header,
                  color: "#fff",
                  textAlign: "center",
                  fontWeight: 700,
                  fontSize: 14,
                  borderRight: tool !== "bmad" ? "1px solid rgba(255,255,255,0.2)" : "none"
                }}>
                  {tool === "openspec" ? "OpenSpec" : tool === "speckit" ? "SpecKit" : "BMAD"}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {section.rows.map((row, i) => (
              <tr key={row.aspect} style={{ background: i % 2 === 0 ? "#fff" : "#f8fafc" }}>
                <td style={{
                  padding: "9px 14px",
                  fontWeight: 600,
                  color: "#334155",
                  borderRight: "1px solid #e2e8f0",
                  borderBottom: "1px solid #f1f5f9",
                  verticalAlign: "top",
                  lineHeight: 1.4,
                }}>
                  {row.aspect}
                </td>
                {["openspec", "speckit", "bmad"].map(tool => (
                  <td key={tool} style={{
                    padding: "9px 14px",
                    color: "#1e293b",
                    borderRight: tool !== "bmad" ? "1px solid #e2e8f0" : "none",
                    borderBottom: "1px solid #f1f5f9",
                    verticalAlign: "top",
                    lineHeight: 1.5,
                  }}>
                    {row[tool]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ fontSize: 11, color: "#94a3b8", marginTop: 12, textAlign: "right" }}>
        Maturity level: OpenSpec (L3) · SpecKit (L4) · BMAD (L5)
      </p>
    </div>
  );
}
