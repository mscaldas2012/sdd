import { useState } from "react";

const levels = [
  { id: "l1", level: "Level 1", name: "Exploratory", color: { header: "#be123c", light: "#fff1f2", border: "#fecdd3", text: "#881337", dot: "#be123c" } },
  { id: "l2", level: "Level 2", name: "In Situ Skills", color: { header: "#b45309", light: "#fffbeb", border: "#fde68a", text: "#78350f", dot: "#b45309" } },
  { id: "l3", level: "Level 3", name: "Spec-Driven", color: { header: "#1d4ed8", light: "#eff6ff", border: "#bfdbfe", text: "#1e3a8a", dot: "#1d4ed8" } },
  { id: "l4", level: "Level 4", name: "Governed", color: { header: "#0f766e", light: "#f0fdfa", border: "#99f6e4", text: "#134e4a", dot: "#0f766e" } },
  { id: "l5", level: "Level 5", name: "Orchestrated", color: { header: "#6d28d9", light: "#f5f3ff", border: "#ddd6fe", text: "#4c1d95", dot: "#6d28d9" } },
];

const RISK = {
  HIGH: { label: "High risk", bg: "#fee2e2", text: "#991b1b", dot: "#dc2626" },
  MED: { label: "Medium risk", bg: "#fef3c7", text: "#92400e", dot: "#d97706" },
  LOW: { label: "Low risk", bg: "#dcfce7", text: "#166534", dot: "#16a34a" },
  MIN: { label: "Minimal risk", bg: "#f0fdf4", text: "#14532d", dot: "#15803d" },
  NA: { label: "Not applicable", bg: "#f8fafc", text: "#64748b", dot: "#94a3b8" },
};

const frameworks = [
  {
    id: "hipaa",
    name: "HIPAA / PHI",
    fullName: "HIPAA — Protected Health Information",
    description: "Governs how PHI is created, stored, transmitted, and processed. AI tools that ingest patient data or generate clinical content must satisfy Privacy and Security Rules.",
    l1: { risk: RISK.HIGH, compliance: "No controls", detail: "AI prompt may inadvertently include PHI. No audit trail, no BAA with AI vendor, no data minimization. Directly non-compliant if any PHI touches the model." },
    l2: { risk: RISK.HIGH, compliance: "Weak controls", detail: "CLAUDE.md may document PHI handling rules, but enforcement is purely manual. Developer discipline is the only safeguard — not auditable." },
    l3: { risk: RISK.MED, compliance: "Partial controls", detail: "Spec files can codify PHI exclusion rules and data handling patterns. Archived deltas create a paper trail. Still requires developer vigilance at implementation." },
    l4: { risk: RISK.LOW, compliance: "Strong controls", detail: "Constitution enforces PHI handling rules at every phase gate. Spec explicitly documents data scope. Reviewer gates catch violations before code ships. BAA and model selection baked into constitution." },
    l5: { risk: RISK.MIN, compliance: "Comprehensive controls", detail: "Dedicated compliance agent validates PHI handling per story. Artifact chain documents data flow end-to-end. QA agent independently verifies no PHI leakage. Closest to audit-ready." },
  },
  {
    id: "nist",
    name: "NIST AI RMF",
    fullName: "NIST AI Risk Management Framework",
    description: "Provides a framework for identifying, assessing, and managing AI risk across four functions: Govern, Map, Measure, Manage. Increasingly referenced by federal agencies and public health orgs adopting AI.",
    l1: { risk: RISK.HIGH, compliance: "None", detail: "No governance, no risk mapping, no measurement. Completely outside NIST AI RMF. AI outputs are untracked and unaccountable." },
    l2: { risk: RISK.HIGH, compliance: "Informal only", detail: "Context files may gesture at risk awareness but provide no structured GOVERN or MAP function. Not auditable or repeatable." },
    l3: { risk: RISK.MED, compliance: "MAP function emerging", detail: "Spec deltas begin to document what AI is doing and why — partial MAP function. Archive gives traceability. GOVERN and MEASURE still absent." },
    l4: { risk: RISK.LOW, compliance: "GOVERN + MAP covered", detail: "Constitution acts as AI governance policy. Phase gates provide measurable checkpoints. Rework metrics enable MEASURE function. MANAGE requires additional operational tooling." },
    l5: { risk: RISK.MIN, compliance: "Full RMF alignment possible", detail: "Multi-agent artifact chain maps to all four RMF functions. Orchestrator can play GOVERN role. QA agent enables MEASURE. Scrum master enables MANAGE. Requires intentional mapping at setup." },
  },
  {
    id: "508",
    name: "Section 508",
    fullName: "Section 508 — Accessibility (Rehabilitation Act)",
    description: "Requires federal electronic and information technology to be accessible to people with disabilities. AI-generated UI components, documents, and content must meet WCAG 2.1 AA standards.",
    l1: { risk: RISK.HIGH, compliance: "None enforced", detail: "AI generates UI or content with no accessibility checks. Color contrast, ARIA labels, keyboard navigation, and alt text are routinely missing from vibe-coded output." },
    l2: { risk: RISK.MED, compliance: "Documented intent only", detail: "CLAUDE.md can include 508 rules (WCAG 2.1 AA, ARIA patterns). AI will attempt compliance but there is no verification step. False confidence risk is high." },
    l3: { risk: RISK.MED, compliance: "Spec-level intent", detail: "Accessibility requirements can be captured in spec deltas. Implementation is constrained by spec but still unverified. Manual testing still required post-implementation." },
    l4: { risk: RISK.LOW, compliance: "Gate-enforced", detail: "Constitution includes 508 checklist. Implementation gate requires accessibility sign-off. Automated a11y test tasks can be mandated in tasks.md before story closes." },
    l5: { risk: RISK.MIN, compliance: "Agent-verified", detail: "Dedicated QA agent can run automated accessibility audits (axe-core, Pa11y) as part of story acceptance. Artifact chain documents 508 compliance per component. Closest to continuous compliance." },
  },
  {
    id: "fedramp",
    name: "FedRAMP / FISMA",
    fullName: "FedRAMP / FISMA — Federal Cloud & Security",
    description: "FedRAMP governs cloud service authorization for federal use. FISMA requires federal agencies to implement information security programs. AI tooling used in government systems must operate within authorized boundaries.",
    l1: { risk: RISK.HIGH, compliance: "Non-compliant by default", detail: "Commercial AI APIs (OpenAI, Anthropic) are not FedRAMP authorized by default. Sending any federal data to these endpoints may violate FISMA. No boundary awareness exists." },
    l2: { risk: RISK.HIGH, compliance: "Awareness only", detail: "Developer may document approved AI endpoints in CLAUDE.md but enforcement is manual. Risk is developer remembering which tools are authorized — not systemic." },
    l3: { risk: RISK.MED, compliance: "Boundary documented", detail: "Spec files can codify approved AI tooling and data boundaries per project. Still relies on developer compliance at implementation time." },
    l4: { risk: RISK.LOW, compliance: "Boundary enforced", detail: "Constitution specifies approved AI endpoints and prohibits unapproved models. Phase gates include security checklist. Audit trail exists per feature." },
    l5: { risk: RISK.LOW, compliance: "Systematized but complex", detail: "Agent configurations can restrict which models each agent calls. Artifact chain documents model usage per story. However, multi-agent orchestration adds attack surface and requires additional boundary analysis." },
  },
  {
    id: "cdc",
    name: "CDC / Public Health",
    fullName: "CDC Data Standards & Public Health Reporting",
    description: "CDC guidelines govern public health data collection, reporting, and dissemination — including case reporting, surveillance data, and health equity considerations. AI systems generating or processing public health data must align with these standards.",
    l1: { risk: RISK.HIGH, compliance: "None", detail: "AI may generate plausible but inaccurate public health content. No validation against CDC reporting standards. Hallucinated statistics or guidance could cause public harm." },
    l2: { risk: RISK.MED, compliance: "Style guidance only", detail: "CLAUDE.md can instruct AI to follow CDC terminology and avoid unsupported claims. Reduces hallucination range but does not validate outputs against current CDC guidance." },
    l3: { risk: RISK.MED, compliance: "Source-anchored specs", detail: "Spec deltas can reference specific CDC data standards and reporting requirements. Implementation is anchored to spec, reducing drift. Validation of outputs against live CDC data still manual." },
    l4: { risk: RISK.LOW, compliance: "Validated at gate", detail: "Constitution includes CDC data quality rules. Gate review validates AI-generated content against current standards before shipping. Rework loop catches inaccurate public health content early." },
    l5: { risk: RISK.MIN, compliance: "Continuously validated", detail: "Analyst and QA agents can be configured to validate against CDC data standards at each story. Artifact chain documents the CDC source for every data claim. Strongest defense against misinformation in public health outputs." },
  },
  {
    id: "hl7",
    name: "HL7 / FHIR",
    fullName: "HL7 / FHIR — Health Data Interoperability",
    description: "HL7 FHIR (Fast Healthcare Interoperability Resources) is the standard for exchanging healthcare data between systems. AI-generated code handling clinical data must produce FHIR-compliant structures.",
    l1: { risk: RISK.HIGH, compliance: "Non-compliant by default", detail: "AI generates data structures based on training patterns, not current FHIR R4/R5 specs. Resulting schemas are likely non-compliant and interoperability-breaking." },
    l2: { risk: RISK.MED, compliance: "Pattern guidance", detail: "CLAUDE.md can include FHIR resource patterns and must-use fields. Reduces structural errors but AI may still generate incorrect cardinality, missing extensions, or wrong code systems." },
    l3: { risk: RISK.MED, compliance: "Spec-constrained", detail: "Spec deltas can reference specific FHIR resources and profiles. AI implementation is anchored to spec structure. Validation against a FHIR validator still required separately." },
    l4: { risk: RISK.LOW, compliance: "Validated in pipeline", detail: "Constitution mandates FHIR validation as a task in tasks.md. Gate cannot close without validation pass. Constitution can specify FHIR version, required profiles, and terminology bindings." },
    l5: { risk: RISK.MIN, compliance: "Agent-enforced", detail: "Architect agent designs FHIR-compliant data models documented in architecture.md. Developer agent implements against spec. QA agent runs FHIR validator as acceptance criterion. Full traceability from resource design to test." },
  },
];

const RiskBadge = ({ risk }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 5,
    padding: "3px 9px", borderRadius: 20,
    background: risk.bg, color: risk.text,
    fontSize: 11, fontWeight: 600, whiteSpace: "nowrap",
  }}>
    <span style={{ width: 7, height: 7, borderRadius: "50%", background: risk.dot, display: "inline-block" }} />
    {risk.label}
  </span>
);

const HeatRow = ({ fw }) => {
  const [expanded, setExpanded] = useState(null);
  const cells = ["l1","l2","l3","l4","l5"];
  return (
    <>
      <tr style={{ borderBottom: "1px solid #f1f5f9", cursor: "default" }}>
        <td style={{ padding: "10px 12px", verticalAlign: "top", minWidth: 130 }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: "#1e293b" }}>{fw.name}</div>
          <div style={{ fontSize: 11, color: "#64748b", marginTop: 2, lineHeight: 1.4 }}>{fw.description.slice(0, 80)}…</div>
        </td>
        {cells.map(c => {
          const cell = fw[c];
          return (
            <td key={c} style={{ padding: "8px 10px", verticalAlign: "top", textAlign: "center", borderLeft: "1px solid #f1f5f9" }}>
              <div style={{ marginBottom: 4 }}><RiskBadge risk={cell.risk} /></div>
              <div style={{ fontSize: 11, color: "#475569", fontWeight: 500 }}>{cell.compliance}</div>
              <button onClick={() => setExpanded(expanded === c ? null : c)} style={{
                marginTop: 5, fontSize: 10, color: "#6d28d9", background: "none",
                border: "none", cursor: "pointer", textDecoration: "underline", padding: 0,
              }}>
                {expanded === c ? "hide detail" : "show detail"}
              </button>
            </td>
          );
        })}
      </tr>
      {cells.some(c => expanded === c) && (
        <tr style={{ background: "#fafafa", borderBottom: "2px solid #e2e8f0" }}>
          <td style={{ padding: "8px 12px" }}>
            <div style={{ fontSize: 11, color: "#64748b", fontStyle: "italic", lineHeight: 1.5 }}>{fw.fullName}</div>
          </td>
          {cells.map(c => (
            <td key={c} style={{ padding: "8px 10px", borderLeft: "1px solid #f1f5f9", verticalAlign: "top" }}>
              {expanded === c && (
                <div style={{ fontSize: 11, color: "#334155", lineHeight: 1.6, background: fw[c].risk.bg, borderRadius: 6, padding: "8px 10px" }}>
                  {fw[c].detail}
                </div>
              )}
            </td>
          ))}
        </tr>
      )}
    </>
  );
};

const heatData = [
  { fw: "HIPAA", l1: 5, l2: 4, l3: 3, l4: 2, l5: 1 },
  { fw: "NIST AI RMF", l1: 5, l2: 4, l3: 3, l4: 2, l5: 1 },
  { fw: "Section 508", l1: 5, l2: 3, l3: 3, l4: 2, l5: 1 },
  { fw: "FedRAMP/FISMA", l1: 5, l2: 5, l3: 3, l4: 2, l5: 2 },
  { fw: "CDC Standards", l1: 5, l2: 3, l3: 3, l4: 2, l5: 1 },
  { fw: "HL7 / FHIR", l1: 5, l2: 3, l3: 3, l4: 2, l5: 1 },
];

const heatColor = v => ["#15803d","#16a34a","#d97706","#dc2626","#991b1b"][v-1];
const heatLabel = v => ["Minimal","Low","Medium","High","Critical"][v-1];

export default function App() {
  const [view, setView] = useState("heatmap");

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 1100, margin: "0 auto", padding: 16 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1e293b", marginBottom: 4 }}>
        Governance & Compliance — AI Maturity × Regulatory Frameworks
      </h2>
      <p style={{ fontSize: 12, color: "#64748b", marginBottom: 16 }}>
        Public health primary · Healthcare secondary · Government tertiary. Click "show detail" in any cell for specific risk narrative.
      </p>

      <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
        {[{ id: "heatmap", label: "Risk Heatmap" }, { id: "detail", label: "Detailed Table" }].map(v => (
          <button key={v.id} onClick={() => setView(v.id)} style={{
            padding: "6px 16px", borderRadius: 6, border: "none", cursor: "pointer",
            fontWeight: 600, fontSize: 12,
            background: view === v.id ? "#334155" : "#e2e8f0",
            color: view === v.id ? "#fff" : "#475569",
          }}>{v.label}</button>
        ))}
      </div>

      {view === "heatmap" && (
        <>
          <div style={{ overflowX: "auto", borderRadius: 10, border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr>
                  <th style={{ padding: "10px 14px", background: "#334155", color: "#fff", textAlign: "left", minWidth: 140, borderRight: "1px solid #475569" }}>Framework</th>
                  {levels.map((l, i) => (
                    <th key={l.id} style={{ padding: "8px 10px", background: l.color.header, color: "#fff", textAlign: "center", minWidth: 130, fontSize: 11, borderRight: i < levels.length - 1 ? "1px solid rgba(255,255,255,0.15)" : "none" }}>
                      <div style={{ fontSize: 10, opacity: 0.8 }}>{l.level}</div>
                      <div style={{ fontWeight: 700 }}>{l.name}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {heatData.map((row, ri) => (
                  <tr key={row.fw} style={{ background: ri % 2 === 0 ? "#fff" : "#f8fafc" }}>
                    <td style={{ padding: "10px 14px", fontWeight: 600, color: "#1e293b", borderRight: "1px solid #e2e8f0", borderBottom: "1px solid #f1f5f9" }}>{row.fw}</td>
                    {["l1","l2","l3","l4","l5"].map((k, ci) => (
                      <td key={k} style={{ padding: "10px", textAlign: "center", borderRight: ci < 4 ? "1px solid #e2e8f0" : "none", borderBottom: "1px solid #f1f5f9" }}>
                        <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                          <div style={{ width: 36, height: 36, borderRadius: 8, background: heatColor(row[k]), display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <span style={{ color: "#fff", fontSize: 16 }}>
                              {row[k] <= 1 ? "✓" : row[k] === 2 ? "↓" : row[k] === 3 ? "△" : row[k] === 4 ? "⚠" : "✕"}
                            </span>
                          </div>
                          <span style={{ fontSize: 10, color: heatColor(row[k]), fontWeight: 600 }}>{heatLabel(row[k])}</span>
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Legend */}
          <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>Risk level:</span>
            {["Minimal","Low","Medium","High","Critical"].map((l, i) => (
              <div key={l} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "#475569" }}>
                <div style={{ width: 14, height: 14, borderRadius: 3, background: heatColor(i+1) }} />
                {l}
              </div>
            ))}
          </div>

          {/* Key insight box */}
          <div style={{ marginTop: 16, background: "#f0fdf4", border: "1px solid #86efac", borderRadius: 8, padding: "12px 16px", fontSize: 12, color: "#166534" }}>
            <strong>Minimum viable compliance threshold for public health:</strong> Level 4 (Governed AI Engineering) is the lowest level where all six frameworks can be systematically addressed. Level 3 can be acceptable for non-PHI, non-clinical tools with manual validation. Level 1–2 should never be used for systems touching patient data, federal reporting, or public health guidance.
          </div>
        </>
      )}

      {view === "detail" && (
        <div style={{ overflowX: "auto", borderRadius: 10, border: "1px solid #e2e8f0", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr>
                <th style={{ padding: "10px 12px", background: "#334155", color: "#fff", textAlign: "left", minWidth: 140, borderRight: "1px solid #475569" }}>Framework</th>
                {levels.map((l, i) => (
                  <th key={l.id} style={{ padding: "8px 10px", background: l.color.header, color: "#fff", textAlign: "center", minWidth: 160, fontSize: 11, borderRight: i < levels.length - 1 ? "1px solid rgba(255,255,255,0.15)" : "none" }}>
                    <div style={{ fontSize: 10, opacity: 0.8 }}>{l.level}</div>
                    <div style={{ fontWeight: 700 }}>{l.name}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {frameworks.map(fw => <HeatRow key={fw.id} fw={fw} />)}
            </tbody>
          </table>
          <div style={{ padding: "10px 14px", background: "#f8fafc", borderTop: "1px solid #e2e8f0", fontSize: 11, color: "#64748b" }}>
            Click "show detail" in any cell to expand the specific risk narrative and compliance guidance for that framework at that maturity level.
          </div>
        </div>
      )}
    </div>
  );
}
