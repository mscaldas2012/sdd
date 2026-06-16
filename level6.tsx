import { useState } from "react";

const color = { header: "#0f172a", light: "#f8fafc", border: "#cbd5e1", text: "#0f172a", accent: "#7c3aed", accentLight: "#f5f3ff", accentBorder: "#ddd6fe" };

const characteristics = [
  {
    id: "compliance",
    icon: "🛡",
    title: "Continuous Compliance Monitoring",
    horizon: "3–5 years for public health adoption",
    what: "AI agents continuously monitor running systems against HIPAA, NIST AI RMF, Section 508, and FHIR profiles — flagging drift in real time rather than at audit time. Compliance becomes a live signal, not a periodic review.",
    earlySignals: [
      "Automated FHIR validation pipelines that run on every data commit today (precursor pattern)",
      "GitHub Actions with accessibility checks on every PR (508 early signal)",
      "SIEM tools with AI-driven anomaly detection for PHI access patterns",
    ],
    publicHealthImpact: "Continuous CDC reporting compliance — systems self-validate case report submissions against current CDC schemas before transmission, flagging schema drift automatically.",
    watchFor: "False negatives: a compliance agent that reports 'green' when it's missing an edge case is more dangerous than no monitoring at all. Human exception review remains essential.",
    readiness: "L4–L5 teams are building the artifact chains and QA agent patterns that will become continuous compliance monitors. The infrastructure is being laid now.",
  },
  {
    id: "hitl",
    icon: "🎛",
    title: "Human-in-the-Loop Only for Exceptions",
    horizon: "2–4 years for low-risk workflows, 5–10 years for clinical systems",
    what: "Routine development tasks — dependency updates, accessibility fixes, schema migrations, test generation, documentation sync — execute autonomously. Humans are paged only when confidence scores fall below threshold or when a change touches a high-risk boundary.",
    earlySignals: [
      "Dependabot and Renovate Bot already do autonomous dependency PRs — proto-L6 for a narrow task",
      "GitHub Copilot Autofix suggesting and applying security fixes without human initiation",
      "Devin and SWE-agent completing full GitHub issues autonomously on narrow, well-scoped tasks",
    ],
    publicHealthImpact: "Surveillance system maintenance: schema updates to public health reporting systems triggered automatically when CDC publishes new data standards, with human review only for breaking changes.",
    watchFor: "Autonomy without auditability is non-compliant in federal contexts. Every autonomous action must produce a dated, signed artifact trail — the same artifact discipline from L5 becomes the audit log at L6.",
    readiness: "Teams at L5 with stable QA agent catch rates above 90% are closest to the exception-handling model. The key metric: how often does the QA agent catch something the developer missed?",
  },
  {
    id: "selfheal",
    icon: "🔄",
    title: "AI-Driven Incident Response & Self-Healing",
    horizon: "4–7 years for public health systems",
    what: "Systems detect their own degradation — failed health checks, data pipeline errors, API schema mismatches — and autonomously attempt remediation: rolling back a deploy, switching to a fallback data source, or re-submitting a failed report with corrected formatting. Humans receive a resolution report, not an alert.",
    earlySignals: [
      "AWS Auto Scaling and self-healing infrastructure (precursor — infrastructure, not code)",
      "PagerDuty's AI-assisted runbooks that suggest remediation steps (semi-autonomous today)",
      "Chaos engineering tools that auto-remediate known failure patterns in staging",
    ],
    publicHealthImpact: "Disease surveillance continuity: if a state health department's HL7 feed breaks format on a holiday weekend, a self-healing agent detects the schema mismatch, applies a known transformation, resubmits, and logs the exception — maintaining surveillance data continuity without on-call escalation.",
    watchFor: "Self-healing in clinical systems requires extremely narrow, pre-approved remediation playbooks. An agent that autonomously modifies patient data to 'fix' a validation error is a HIPAA catastrophe. Autonomy boundaries must be codified explicitly.",
    readiness: "Begins with well-documented runbooks at L4–L5. If your team can't write the runbook, the agent can't execute it safely.",
  },
];

const timeline = [
  { year: "Now", label: "L5 teams stable", detail: "Multi-agent orchestration mature. Artifact chains reliable. QA catch rates measurable.", color: "#6d28d9" },
  { year: "1–2 yrs", label: "Proto-L6 emerges", detail: "Autonomous dependency PRs, accessibility auto-fixes, narrow self-healing infra patterns adopted in health IT.", color: "#7c3aed" },
  { year: "3–5 yrs", label: "Continuous compliance", detail: "AI compliance monitors standard in regulated industries. HIPAA and FHIR validation continuous, not periodic. CDC reporting self-validates.", color: "#8b5cf6" },
  { year: "5–7 yrs", label: "Exception-only human review", detail: "Routine dev tasks fully autonomous. Humans govern policy and exceptions. Clinical systems still require tighter HITL boundaries.", color: "#a78bfa" },
  { year: "7–10 yrs", label: "Self-healing clinical systems", detail: "Narrow, pre-approved autonomous remediation in public health infrastructure. Full audit trail mandatory. Regulatory frameworks catch up.", color: "#c4b5fd" },
];

const prerequisites = [
  { level: "L4", item: "Constitution pattern", why: "Becomes the autonomous agent's policy boundary — what it may and may not do without human approval." },
  { level: "L4", item: "Phase gate logs", why: "Become the audit trail format that L6 autonomous actions must replicate for every action taken." },
  { level: "L5", item: "Artifact chain discipline", why: "Every L6 autonomous action must produce a dated artifact. Teams without this habit can't make L6 auditable." },
  { level: "L5", item: "QA agent catch rate metric", why: "The primary readiness signal. If your QA agent isn't reliably catching errors, autonomous execution will compound them." },
  { level: "L5", item: "Agent role separation", why: "L6 adds an Orchestrator and Monitor role on top of L5's agent roster. Teams that haven't separated roles yet aren't ready." },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [activeChar, setActiveChar] = useState("compliance");

  const char = characteristics.find(c => c.id === activeChar);

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 1000, margin: "0 auto", padding: 16 }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #0f172a, #4c1d95)", borderRadius: 10, padding: "20px 24px", marginBottom: 20, color: "#fff" }}>
        <div style={{ fontSize: 11, opacity: 0.7, marginBottom: 4, letterSpacing: "0.08em", textTransform: "uppercase" }}>Level 6 — Horizon</div>
        <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Autonomous AI Systems</div>
        <div style={{ fontSize: 13, opacity: 0.8, lineHeight: 1.6, maxWidth: 700 }}>
          AI initiates, executes, monitors, and remediates without human instruction. Humans govern policy and handle exceptions. Not fully here yet — but the infrastructure is being built at L4–L5 today.
        </div>
        <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
          {["Horizon: 3–10 years", "Public health adoption: conservative end", "Prerequisite: stable L5"].map(tag => (
            <span key={tag} style={{ background: "rgba(255,255,255,0.15)", borderRadius: 20, padding: "3px 12px", fontSize: 11, fontWeight: 600 }}>{tag}</span>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
        {[{ id: "overview", label: "Characteristics" }, { id: "timeline", label: "Adoption Timeline" }, { id: "prerequisites", label: "Prerequisites from L5" }, { id: "compliance", label: "Compliance Posture" }].map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            padding: "6px 16px", borderRadius: 6, border: "none", cursor: "pointer",
            fontWeight: 600, fontSize: 12,
            background: activeTab === t.id ? "#0f172a" : "#e2e8f0",
            color: activeTab === t.id ? "#fff" : "#475569",
          }}>{t.label}</button>
        ))}
      </div>

      {/* Characteristics */}
      {activeTab === "overview" && (
        <>
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            {characteristics.map(c => (
              <button key={c.id} onClick={() => setActiveChar(c.id)} style={{
                padding: "6px 14px", borderRadius: 6, border: `1px solid ${activeChar === c.id ? "#7c3aed" : "#e2e8f0"}`,
                cursor: "pointer", fontWeight: 600, fontSize: 12,
                background: activeChar === c.id ? "#f5f3ff" : "#fff",
                color: activeChar === c.id ? "#4c1d95" : "#475569",
              }}>{c.icon} {c.title.split(" ").slice(0, 2).join(" ")}…</button>
            ))}
          </div>

          <div style={{ borderRadius: 10, border: "1px solid #e2e8f0", overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.06)" }}>
            <div style={{ background: "#0f172a", padding: "14px 20px", color: "#fff" }}>
              <span style={{ fontSize: 20, marginRight: 10 }}>{char.icon}</span>
              <span style={{ fontSize: 16, fontWeight: 700 }}>{char.title}</span>
              <span style={{ marginLeft: 14, background: "rgba(255,255,255,0.15)", borderRadius: 20, padding: "2px 12px", fontSize: 11 }}>📅 {char.horizon}</span>
            </div>
            <div style={{ padding: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#334155", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>What it looks like</div>
                <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.7, background: "#f8fafc", borderRadius: 8, padding: "12px 14px" }}>{char.what}</div>

                <div style={{ fontSize: 11, fontWeight: 700, color: "#334155", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8, marginTop: 16 }}>Early signals today</div>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {char.earlySignals.map((s, i) => (
                    <li key={i} style={{ fontSize: 12, color: "#475569", lineHeight: 1.6, marginBottom: 4 }}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#0f766e", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>Public health impact</div>
                <div style={{ fontSize: 12, color: "#134e4a", lineHeight: 1.7, background: "#f0fdfa", borderRadius: 8, padding: "12px 14px", border: "1px solid #99f6e4" }}>{char.publicHealthImpact}</div>

                <div style={{ fontSize: 11, fontWeight: 700, color: "#dc2626", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8, marginTop: 16 }}>Watch for</div>
                <div style={{ fontSize: 12, color: "#991b1b", lineHeight: 1.7, background: "#fff1f2", borderRadius: 8, padding: "12px 14px", border: "1px solid #fecdd3" }}>{char.watchFor}</div>

                <div style={{ fontSize: 11, fontWeight: 700, color: "#6d28d9", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8, marginTop: 16 }}>Readiness signal</div>
                <div style={{ fontSize: 12, color: "#4c1d95", lineHeight: 1.7, background: "#f5f3ff", borderRadius: 8, padding: "12px 14px", border: "1px solid #ddd6fe" }}>{char.readiness}</div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Timeline */}
      {activeTab === "timeline" && (
        <div>
          <p style={{ fontSize: 12, color: "#64748b", marginBottom: 20 }}>Estimated adoption curve for public health and government contexts — conservative relative to commercial software.</p>
          <div style={{ position: "relative", paddingLeft: 24 }}>
            <div style={{ position: "absolute", left: 11, top: 0, bottom: 0, width: 2, background: "linear-gradient(180deg, #6d28d9, #c4b5fd)" }} />
            {timeline.map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 16, marginBottom: 24, position: "relative" }}>
                <div style={{ position: "absolute", left: -18, top: 4, width: 14, height: 14, borderRadius: "50%", background: t.color, border: "2px solid #fff", boxShadow: "0 0 0 2px " + t.color }} />
                <div style={{ flex: 1, background: "#fff", borderRadius: 8, border: "1px solid #e2e8f0", padding: "12px 16px", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                    <span style={{ background: t.color, color: "#fff", borderRadius: 20, padding: "2px 12px", fontSize: 11, fontWeight: 700 }}>{t.year}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#1e293b" }}>{t.label}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "#64748b", lineHeight: 1.6 }}>{t.detail}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 8, padding: "12px 16px", fontSize: 12, color: "#78350f" }}>
            <strong>For program managers:</strong> Public health and government timelines lag commercial by 2–4 years due to regulatory validation cycles, procurement constraints, and the higher consequence of failure. Budget horizon scanning now — pilot planning in 2–3 years.
          </div>
        </div>
      )}

      {/* Prerequisites */}
      {activeTab === "prerequisites" && (
        <>
          <p style={{ fontSize: 12, color: "#64748b", marginBottom: 16 }}>L6 isn't a tool you adopt — it's a capability that emerges from L4–L5 discipline. These are the specific patterns that must be stable before any L6 characteristic is safe to pursue.</p>
          <div style={{ borderRadius: 10, border: "1px solid #e2e8f0", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr>
                  <th style={{ padding: "10px 14px", background: "#334155", color: "#fff", textAlign: "left", borderRight: "1px solid #475569", width: 60 }}>From</th>
                  <th style={{ padding: "10px 14px", background: "#334155", color: "#fff", textAlign: "left", borderRight: "1px solid #475569", width: 200 }}>L4–L5 Pattern</th>
                  <th style={{ padding: "10px 14px", background: "#334155", color: "#fff", textAlign: "left" }}>Why it becomes the L6 foundation</th>
                </tr>
              </thead>
              <tbody>
                {prerequisites.map((p, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "10px 14px", borderRight: "1px solid #e2e8f0", verticalAlign: "top" }}>
                      <span style={{ background: p.level === "L4" ? "#0f766e" : "#6d28d9", color: "#fff", borderRadius: 4, padding: "2px 8px", fontSize: 11, fontWeight: 700 }}>{p.level}</span>
                    </td>
                    <td style={{ padding: "10px 14px", borderRight: "1px solid #e2e8f0", verticalAlign: "top", fontWeight: 600, color: "#334155" }}>{p.item}</td>
                    <td style={{ padding: "10px 14px", verticalAlign: "top", color: "#475569", lineHeight: 1.6 }}>{p.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: 16, background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 8, padding: "12px 16px", fontSize: 12, color: "#4c1d95" }}>
            <strong>Key insight:</strong> L6 isn't a leap — it's an emergence. Teams doing L5 well are already building every component L6 requires. The transition is less about adopting new tools and more about extending trust boundaries on patterns that are already proven.
          </div>
        </>
      )}

      {/* Compliance */}
      {activeTab === "compliance" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {[
            { fw: "HIPAA / PHI", risk: "Critical boundary", color: "#dc2626", bg: "#fff1f2", border: "#fecdd3", detail: "Autonomous agents must operate in zero-PHI zones by default. Any autonomous action touching PHI requires a pre-approved, audited remediation playbook — not open-ended agent reasoning. Every action must produce a signed, timestamped artifact. BAA with AI vendor must cover autonomous operation, not just interactive use." },
            { fw: "NIST AI RMF", risk: "Strongest alignment", color: "#15803d", bg: "#f0fdf4", border: "#86efac", detail: "L6 is where NIST AI RMF fully applies. The GOVERN function maps to autonomous agent policy boundaries. MAP covers the systems the agents interact with. MEASURE becomes continuous (not periodic). MANAGE is the exception-handling workflow. L6 teams should formally adopt NIST AI RMF as their operating framework." },
            { fw: "Section 508", risk: "High opportunity", color: "#0f766e", bg: "#f0fdfa", border: "#99f6e4", detail: "Continuous 508 compliance monitoring is one of the earliest viable L6 patterns. Automated accessibility agents running axe-core and Pa11y on every deploy are achievable today. Public health portals and government dashboards are ideal candidates — high compliance obligation, well-defined standards, automatable validation." },
            { fw: "FedRAMP / FISMA", risk: "Highest complexity", color: "#b45309", bg: "#fffbeb", border: "#fde68a", detail: "Autonomous agents calling multiple AI endpoints dramatically increase the FedRAMP boundary analysis surface. Each agent must use only FedRAMP-authorized models. Autonomous actions must be logged to FISMA-compliant audit systems. This is the primary reason L6 adoption in government will lag commercial by 4+ years." },
            { fw: "CDC Standards", risk: "High value use case", color: "#1d4ed8", bg: "#eff6ff", border: "#bfdbfe", detail: "Continuous validation of public health reporting against current CDC schemas is one of the highest-value L6 applications. Surveillance systems that self-validate and self-correct submission formatting before transmission would significantly reduce reporting lag and error rates — directly improving public health intelligence." },
            { fw: "HL7 / FHIR", risk: "Early adopter ready", color: "#6d28d9", bg: "#f5f3ff", border: "#ddd6fe", detail: "FHIR validation is already highly automatable. L6 agents that continuously validate data models against FHIR R4/R5 profiles, detect schema drift, and flag breaking changes before they reach production are achievable within 2–3 years. Health information exchanges are the natural first adopter context." },
          ].map(f => (
            <div key={f.fw} style={{ borderRadius: 8, border: `1px solid ${f.border}`, background: f.bg, padding: "14px 16px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontWeight: 700, fontSize: 13, color: "#1e293b" }}>{f.fw}</span>
                <span style={{ background: f.color, color: "#fff", borderRadius: 20, padding: "2px 10px", fontSize: 10, fontWeight: 700 }}>{f.risk}</span>
              </div>
              <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.6 }}>{f.detail}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
