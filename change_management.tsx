import { useState } from "react";

const levels = [
  { id: "l1", level: "L1", name: "Exploratory", color: "#be123c", light: "#fff1f2", border: "#fecdd3", text: "#881337" },
  { id: "l2", level: "L2", name: "In Situ Skills", color: "#b45309", light: "#fffbeb", border: "#fde68a", text: "#78350f" },
  { id: "l3", level: "L3", name: "Spec-Driven", color: "#1d4ed8", light: "#eff6ff", border: "#bfdbfe", text: "#1e3a8a" },
  { id: "l4", level: "L4", name: "Governed", color: "#0f766e", light: "#f0fdfa", border: "#99f6e4", text: "#134e4a" },
  { id: "l5", level: "L5", name: "Orchestrated", color: "#6d28d9", light: "#f5f3ff", border: "#ddd6fe", text: "#4c1d95" },
];

const transitions = [
  {
    from: "L1", to: "L2",
    fromName: "Exploratory", toName: "In Situ Skills",
    fromColor: "#be123c", toColor: "#b45309",
    trigger: "Team is frustrated by inconsistent AI output — same prompt, different results across sessions or developers.",
    duration: "2–4 weeks",
    pmActions: [
      "Schedule a 1hr team retrospective: 'What AI patterns are working? What keeps breaking?'",
      "Assign one developer to draft the first CLAUDE.md — make it a team artifact, not personal",
      "Add 'update CLAUDE.md' as a standing item in sprint retrospectives",
      "Set a 30-day review to assess consistency improvement",
    ],
    teamActions: [
      "Each developer documents their 3 most reused prompts into a shared library",
      "Agree on a shared .cursorrules or AGENTS.md format for the repo",
      "Run a 'context file swap' — use each other's CLAUDE.md and compare outputs",
    ],
    complianceNote: "Good time to add PHI exclusion rules and approved AI tool list to CLAUDE.md. Low effort, meaningful risk reduction.",
    skipRisk: "Skipping L2 means the team never builds the habit of intentional context. L3 specs will be vague and ineffective — 'garbage in, garbage out' at scale.",
    readyWhen: "Context files are stable for 2+ sprints. New team members can onboard using CLAUDE.md alone. Prompts are consistent across developers.",
    barriers: {
      overhead: "CLAUDE.md feels like documentation for documentation's sake. Frame it as 'our AI team member's onboarding doc' — it exists so you don't re-explain the project every session.",
      compliance: "Legal/security may ask which AI tools are approved. Use CLAUDE.md to document exactly this — it becomes your evidence of due diligence.",
      skipping: "N/A at this transition — most teams start here naturally.",
    },
  },
  {
    from: "L2", to: "L3",
    fromName: "In Situ Skills", toName: "Spec-Driven",
    fromColor: "#b45309", toColor: "#1d4ed8",
    trigger: "Team asks: 'How do we share our AI context across people and across time?' Context files feel personal and fragile.",
    duration: "3–6 weeks",
    pmActions: [
      "Pilot OpenSpec on one low-risk feature — not a compliance-critical system first",
      "Run a 'spec writing workshop' — write one spec together as a team before going solo",
      "Add spec review to your Definition of Ready: no story starts without a spec delta",
      "Track cycle time from propose → archive for the first 5 changes",
    ],
    teamActions: [
      "Practice writing specs at the right level — not too detailed (over-constraining), not too vague (useless)",
      "Use the spec folder as the single source of truth in standups: 'where is this change in the cycle?'",
      "Archive completed changes religiously — the archive IS the institutional memory",
    ],
    complianceNote: "Specs create your first real audit trail. Each change folder documents intent, design, and implementation decisions — valuable evidence for HIPAA and NIST AI RMF audits.",
    skipRisk: "Teams that jump from L2 to L4 without L3 struggle to write good specs. Phase gates at L4 lose value if the specs being reviewed are low quality. You can't gate-review your way out of a bad spec.",
    readyWhen: "Team writes specs without being prompted. Archived deltas are the first place anyone looks when a bug appears. Specs feel like they reduce confusion, not add it.",
    barriers: {
      overhead: "Specs feel like extra work before 'real' work. Show the team their own rework rate — specs prevent the back-and-forth that actually kills time.",
      compliance: "Program managers may ask if specs are sufficient for audit. Yes — archived spec deltas with proposal, design, and tasks are directly auditable. Show them a completed change folder.",
      skipping: "Most common skip: L2 → L4. Teams grab SpecKit before building spec-writing discipline. Result: gates are rubber-stamped because no one knows how to critically review an AI-generated spec.",
    },
  },
  {
    from: "L3", to: "L4",
    fromName: "Spec-Driven", toName: "Governed",
    fromColor: "#1d4ed8", toColor: "#0f766e",
    trigger: "Team notices specs are good but AI still drifts during implementation. 'The spec said one thing, the code does another.'",
    duration: "4–8 weeks",
    pmActions: [
      "Draft the team's first constitution.md — start with 5 rules, not 50",
      "Introduce phase gates as part of your sprint workflow: spec review = sprint planning gate",
      "Assign a 'gate keeper' role per sprint — rotates so everyone learns to review critically",
      "Track gate reject rate: a 0% reject rate means gates are rubber-stamped",
    ],
    teamActions: [
      "Practice rejecting AI-generated specs — find the gaps, ambiguities, and missing edge cases",
      "Write tests before implementation (TDD) — SpecKit enforces this; build the habit first",
      "Treat the constitution as a living document — add a rule every time AI does something wrong twice",
    ],
    complianceNote: "This is the minimum viable level for HIPAA, CDC, and Section 508 compliance. Constitution.md becomes your AI governance policy document. Gate approval logs are your audit evidence.",
    skipRisk: "L4 without L3 discipline means the constitution is hollow and gates are theater. Teams sign off on specs they haven't really read. The framework exists but the culture doesn't.",
    readyWhen: "Gate reject rate is between 10–30% (healthy tension). Constitution hasn't needed a new rule in 4+ weeks. Implementation consistently matches spec on first delivery.",
    barriers: {
      overhead: "Phase gates slow the team down. They do — intentionally. Frame it: 'We're trading speed-to-code for speed-to-done. Rework is the real slowdown.' Show the rework cost curve.",
      compliance: "Security teams will ask about the constitution. Share it — it demonstrates AI governance policy, approved models, data handling rules, and review checkpoints. This is exactly what auditors want to see.",
      skipping: "L3 → L5 is the most dangerous skip. Multi-agent orchestration without governance discipline creates compounding errors — one agent's bad output becomes another agent's bad input.",
    },
  },
  {
    from: "L4", to: "L5",
    fromName: "Governed", toName: "Orchestrated",
    fromColor: "#0f766e", toColor: "#6d28d9",
    trigger: "Team delivery is predictable but throughput is the bottleneck. 'We're governed but we can't parallelize.'",
    duration: "8–16 weeks",
    pmActions: [
      "Map your team's existing roles to BMAD agent personas before touching the tooling",
      "Run a BMAD pilot on a complete but low-stakes greenfield project — not a migration or compliance system",
      "Budget for 2–3× higher token costs during the learning period",
      "Set explicit success criteria: what does 'working L5' look like for this team in 90 days?",
    ],
    teamActions: [
      "Each team member 'owns' one agent persona for the pilot — learn it deeply before rotating",
      "Treat the artifact chain as the sprint board — standups reference artifacts, not tasks",
      "Run a chaos test: intentionally introduce a bad architecture.md and see if QA catches it",
    ],
    complianceNote: "L5 enables the strongest compliance posture but introduces new surface area. Document which AI models each agent uses — FedRAMP boundary analysis must account for every agent endpoint. QA agent should run automated 508 and FHIR validation as acceptance criteria.",
    skipRisk: "L4 → L5 without stable governance means agent errors compound. A hallucinating architect agent produces a bad architecture.md, which causes the developer agent to build the wrong thing, which the QA agent validates against the wrong spec. The entire chain is only as strong as its weakest artifact.",
    readyWhen: "Artifact chain completes without human intervention 70%+ of the time. Token cost per story point is stable and within budget. QA agent catch rate exceeds manual review catch rate from L4.",
    barriers: {
      overhead: "BMAD setup is genuinely complex. Acknowledge it — don't undersell it. Frame the investment: 'We're building an AI team, not just buying a tool. Teams take time to onboard.'",
      compliance: "Multi-agent systems are harder to audit than single-agent. Build the audit trail explicitly: every agent handoff must produce a dated, versioned artifact. This is non-negotiable in public health contexts.",
      skipping: "No common skip target from L5 — it's the current ceiling. Watch for teams declaring L5 without actually configuring agents properly. 'We use BMAD' ≠ 'We are at L5.'",
    },
  },
];

const Section = ({ title, children, color = "#334155" }) => (
  <div style={{ marginBottom: 16 }}>
    <div style={{ fontSize: 11, fontWeight: 700, color, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>{title}</div>
    {children}
  </div>
);

const BulletList = ({ items, color = "#1e293b" }) => (
  <ul style={{ margin: 0, paddingLeft: 18 }}>
    {items.map((item, i) => (
      <li key={i} style={{ fontSize: 12, color, lineHeight: 1.6, marginBottom: 3 }}>{item}</li>
    ))}
  </ul>
);

const BarrierCard = ({ label, text, color }) => (
  <div style={{ background: "#f8fafc", border: `1px solid ${color}33`, borderLeft: `3px solid ${color}`, borderRadius: 6, padding: "8px 12px", marginBottom: 8 }}>
    <div style={{ fontSize: 11, fontWeight: 700, color, marginBottom: 3 }}>{label}</div>
    <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.5 }}>{text}</div>
  </div>
);

export default function App() {
  const [view, setView] = useState("roadmap");
  const [activeT, setActiveT] = useState(0);

  const t = transitions[activeT];

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 1000, margin: "0 auto", padding: 16 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1e293b", marginBottom: 4 }}>Team Change Management — AI Maturity Transitions</h2>
      <p style={{ fontSize: 12, color: "#64748b", marginBottom: 16 }}>For project managers, team leads, and program managers navigating AI adoption across maturity levels.</p>

      <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
        {[{ id: "roadmap", label: "Transition Roadmap" }, { id: "playbook", label: "Transition Playbook" }].map(v => (
          <button key={v.id} onClick={() => setView(v.id)} style={{
            padding: "6px 16px", borderRadius: 6, border: "none", cursor: "pointer",
            fontWeight: 600, fontSize: 12,
            background: view === v.id ? "#334155" : "#e2e8f0",
            color: view === v.id ? "#fff" : "#475569",
          }}>{v.label}</button>
        ))}
      </div>

      {view === "roadmap" && (
        <>
          {/* Visual roadmap */}
          <div style={{ overflowX: "auto", paddingBottom: 8 }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 0, minWidth: 700, position: "relative" }}>
              {levels.map((l, i) => (
                <div key={l.id} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                    {/* Level pill */}
                    <div style={{ background: l.color, color: "#fff", borderRadius: 10, padding: "8px 10px", textAlign: "center", width: "100%", maxWidth: 140 }}>
                      <div style={{ fontSize: 10, opacity: 0.85 }}>{l.level}</div>
                      <div style={{ fontSize: 13, fontWeight: 700 }}>{l.name}</div>
                    </div>
                    {/* Duration below */}
                    {i < transitions.length && (
                      <div style={{ marginTop: 8, fontSize: 10, color: "#94a3b8", textAlign: "center" }}>
                        {transitions[i].duration}
                      </div>
                    )}
                  </div>
                  {/* Arrow */}
                  {i < levels.length - 1 && (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "0 4px", marginTop: -18 }}>
                      <div style={{ fontSize: 18, color: "#cbd5e1" }}>→</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Barrier summary table */}
          <div style={{ marginTop: 24, overflowX: "auto", borderRadius: 10, border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr>
                  <th style={{ padding: "10px 14px", background: "#334155", color: "#fff", textAlign: "left", minWidth: 130, borderRight: "1px solid #475569" }}>Transition</th>
                  <th style={{ padding: "10px 14px", background: "#334155", color: "#fff", textAlign: "left", borderRight: "1px solid #475569" }}>Trigger signal</th>
                  <th style={{ padding: "10px 14px", background: "#334155", color: "#fff", textAlign: "left", borderRight: "1px solid #475569" }}>Duration</th>
                  <th style={{ padding: "10px 14px", background: "#334155", color: "#fff", textAlign: "left", borderRight: "1px solid #475569" }}>Ready when…</th>
                  <th style={{ padding: "10px 14px", background: "#7f1d1d", color: "#fff", textAlign: "left" }}>Skip risk</th>
                </tr>
              </thead>
              <tbody>
                {transitions.map((t, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "10px 14px", borderRight: "1px solid #e2e8f0", verticalAlign: "top" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ background: t.fromColor, color: "#fff", borderRadius: 4, padding: "2px 6px", fontSize: 11, fontWeight: 700 }}>{t.from}</span>
                        <span style={{ color: "#94a3b8" }}>→</span>
                        <span style={{ background: t.toColor, color: "#fff", borderRadius: 4, padding: "2px 6px", fontSize: 11, fontWeight: 700 }}>{t.to}</span>
                      </div>
                    </td>
                    <td style={{ padding: "10px 14px", borderRight: "1px solid #e2e8f0", verticalAlign: "top", color: "#334155", lineHeight: 1.5 }}>{t.trigger}</td>
                    <td style={{ padding: "10px 14px", borderRight: "1px solid #e2e8f0", verticalAlign: "top", color: "#334155", fontWeight: 600, whiteSpace: "nowrap" }}>{t.duration}</td>
                    <td style={{ padding: "10px 14px", borderRight: "1px solid #e2e8f0", verticalAlign: "top", color: "#334155", lineHeight: 1.5 }}>{t.readyWhen}</td>
                    <td style={{ padding: "10px 14px", verticalAlign: "top", color: "#991b1b", lineHeight: 1.5 }}>{t.skipRisk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: 14, background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 8, padding: "12px 16px", fontSize: 12, color: "#78350f" }}>
            <strong>Rule for program managers:</strong> Never approve a level skip without documenting the risk assumption explicitly. The most common failure pattern is a team self-declaring at L4–L5 because they adopted the tooling without the discipline. Tooling ≠ maturity.
          </div>
        </>
      )}

      {view === "playbook" && (
        <>
          {/* Transition selector */}
          <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
            {transitions.map((t, i) => (
              <button key={i} onClick={() => setActiveT(i)} style={{
                padding: "6px 14px", borderRadius: 6, border: "none", cursor: "pointer",
                fontWeight: 600, fontSize: 12,
                background: activeT === i ? "#334155" : "#e2e8f0",
                color: activeT === i ? "#fff" : "#475569",
              }}>
                {t.from} → {t.to}
              </button>
            ))}
          </div>

          {/* Playbook card */}
          <div style={{ borderRadius: 10, border: "1px solid #e2e8f0", overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.07)" }}>
            {/* Header */}
            <div style={{ background: `linear-gradient(135deg, ${t.fromColor}, ${t.toColor})`, padding: "16px 20px", color: "#fff" }}>
              <div style={{ fontSize: 13, opacity: 0.85, marginBottom: 2 }}>Transition playbook</div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{t.fromName} → {t.toName}</div>
              <div style={{ fontSize: 12, opacity: 0.8, marginTop: 4 }}>Estimated duration: {t.duration}</div>
            </div>

            <div style={{ padding: "20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              {/* Left column */}
              <div>
                <Section title="Trigger signal" color="#334155">
                  <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.6, background: "#f8fafc", borderRadius: 6, padding: "10px 12px", borderLeft: "3px solid #94a3b8" }}>
                    {t.trigger}
                  </div>
                </Section>

                <Section title="Project manager actions" color="#0f766e">
                  <BulletList items={t.pmActions} color="#134e4a" />
                </Section>

                <Section title="Team actions" color="#1d4ed8">
                  <BulletList items={t.teamActions} color="#1e3a8a" />
                </Section>
              </div>

              {/* Right column */}
              <div>
                <Section title="Ready to advance when…" color="#15803d">
                  <div style={{ fontSize: 12, color: "#166534", lineHeight: 1.6, background: "#f0fdf4", borderRadius: 6, padding: "10px 12px", borderLeft: "3px solid #16a34a" }}>
                    {t.readyWhen}
                  </div>
                </Section>

                <Section title="Compliance note" color="#6d28d9">
                  <div style={{ fontSize: 12, color: "#4c1d95", lineHeight: 1.6, background: "#f5f3ff", borderRadius: 6, padding: "10px 12px", borderLeft: "3px solid #7c3aed" }}>
                    {t.complianceNote}
                  </div>
                </Section>

                <Section title="Barrier handling" color="#dc2626">
                  <BarrierCard label="Resistance to overhead" text={t.barriers.overhead} color="#dc2626" />
                  <BarrierCard label="Compliance / security concerns" text={t.barriers.compliance} color="#7c3aed" />
                  <BarrierCard label="Skip risk" text={t.barriers.skipping} color="#b45309" />
                </Section>
              </div>
            </div>

            {/* Skip risk footer */}
            <div style={{ background: "#fff1f2", borderTop: "1px solid #fecdd3", padding: "12px 20px" }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#be123c", marginRight: 8 }}>⚠ If your team skips this transition:</span>
              <span style={{ fontSize: 12, color: "#9f1239" }}>{t.skipRisk}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
