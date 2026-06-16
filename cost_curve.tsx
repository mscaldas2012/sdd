import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, ResponsiveContainer, Area, AreaChart, ComposedChart, Bar } from "recharts";

const levels = ["L1\nVibe Coding", "L2\nIn Situ", "L3\nSpec-Driven", "L4\nGoverned", "L5\nOrchestrated"];

const data = [
  { level: "L1", label: "L1 — Vibe Coding", setup: 0, tokenCost: 5, rework: 90, timeOverhead: 5, predictability: 5, qualityRisk: 95 },
  { level: "L2", label: "L2 — In Situ Skills", setup: 10, tokenCost: 8, rework: 55, timeOverhead: 15, predictability: 30, qualityRisk: 65 },
  { level: "L3", label: "L3 — Spec-Driven", setup: 25, tokenCost: 20, rework: 30, timeOverhead: 30, predictability: 55, qualityRisk: 40 },
  { level: "L4", label: "L4 — Governed", setup: 45, tokenCost: 35, rework: 15, timeOverhead: 50, predictability: 78, qualityRisk: 20 },
  { level: "L5", label: "L5 — Orchestrated", setup: 80, tokenCost: 85, rework: 8, timeOverhead: 80, predictability: 95, qualityRisk: 8 },
];

const views = [
  { id: "costs", label: "Cost Breakdown" },
  { id: "tradeoff", label: "Cost vs Value" },
  { id: "rework", label: "Rework & Risk" },
];

const CustomTooltip = ({ active, payload = [] }: { active?: boolean; payload?: any[]; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, padding: "10px 14px", fontSize: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <p style={{ fontWeight: 700, color: "#1e293b", marginBottom: 6 }}>{payload[0]?.payload?.label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: p.color, margin: "2px 0" }}>
            {p.name}: <strong>{p.value}</strong>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function App() {
  const [view, setView] = useState("costs");

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 820, margin: "0 auto", padding: "16px" }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1e293b", marginBottom: 4 }}>Cost & Value Curve — AI Maturity Levels</h2>
      <p style={{ fontSize: 12, color: "#64748b", marginBottom: 16 }}>Relative scale (0–100) across cost dimensions and value delivered. Not absolute dollar figures — proportional relationships.</p>

      <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
        {views.map(v => (
          <button key={v.id} onClick={() => setView(v.id)} style={{
            padding: "6px 14px", borderRadius: 6, border: "none", cursor: "pointer",
            fontWeight: 600, fontSize: 12,
            background: view === v.id ? "#334155" : "#e2e8f0",
            color: view === v.id ? "#fff" : "#475569",
          }}>
            {v.label}
          </button>
        ))}
      </div>

      {view === "costs" && (
        <>
          <p style={{ fontSize: 12, color: "#64748b", marginBottom: 12 }}>Three cost dimensions grow as maturity increases — but at different rates.</p>
          <ResponsiveContainer width="100%" height={320}>
            <ComposedChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="level" tick={{ fontSize: 12, fill: "#64748b" }} />
              <YAxis tick={{ fontSize: 11, fill: "#64748b" }} domain={[0, 100]} tickFormatter={v => `${v}`} label={{ value: "Relative cost", angle: -90, position: "insideLeft", offset: 10, style: { fontSize: 11, fill: "#94a3b8" } }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="setup" name="Setup & onboarding cost" stroke="#6d28d9" strokeWidth={2.5} dot={{ r: 5, fill: "#6d28d9" }} />
              <Line type="monotone" dataKey="tokenCost" name="Token / API cost per feature" stroke="#0f766e" strokeWidth={2.5} dot={{ r: 5, fill: "#0f766e" }} />
              <Line type="monotone" dataKey="timeOverhead" name="Process time overhead" stroke="#b45309" strokeWidth={2.5} dot={{ r: 5, fill: "#b45309" }} />
            </ComposedChart>
          </ResponsiveContainer>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 16 }}>
            {[
              { color: "#6d28d9", label: "Setup & onboarding", note: "Grows steeply at L4→L5. Agent persona configs, YAML workflows, and team training are significant one-time investments." },
              { color: "#0f766e", label: "Token / API cost", note: "Relatively flat until L5. Multi-agent orchestration in BMAD can burn 5–10× more tokens than single-agent workflows." },
              { color: "#b45309", label: "Process time overhead", note: "Grows steadily. L4 adds planning cycles; L5 adds inter-agent coordination time before any code is written." },
            ].map(c => (
              <div key={c.label} style={{ background: "#f8fafc", borderRadius: 8, padding: "10px 12px", border: `1px solid ${c.color}22` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                  <div style={{ width: 12, height: 12, borderRadius: "50%", background: c.color }} />
                  <span style={{ fontWeight: 600, fontSize: 12, color: "#1e293b" }}>{c.label}</span>
                </div>
                <p style={{ fontSize: 11, color: "#64748b", margin: 0, lineHeight: 1.5 }}>{c.note}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {view === "tradeoff" && (
        <>
          <p style={{ fontSize: 12, color: "#64748b", marginBottom: 12 }}>Total cost rises with maturity — but so does predictability. The value crossover happens around L3–L4.</p>
          <ResponsiveContainer width="100%" height={320}>
            <ComposedChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="level" tick={{ fontSize: 12, fill: "#64748b" }} />
              <YAxis tick={{ fontSize: 11, fill: "#64748b" }} domain={[0, 100]} label={{ value: "Relative score", angle: -90, position: "insideLeft", offset: 10, style: { fontSize: 11, fill: "#94a3b8" } }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="tokenCost" name="Total cost (setup + tokens + time)" fill="#94a3b8" opacity={0.4} />
              <Line type="monotone" dataKey="predictability" name="Output predictability & quality" stroke="#1d4ed8" strokeWidth={3} dot={{ r: 5, fill: "#1d4ed8" }} />
              <ReferenceLine x="L3" stroke="#f59e0b" strokeDasharray="6 3" label={{ value: "Value crossover zone", position: "top", fontSize: 10, fill: "#b45309" }} />
            </ComposedChart>
          </ResponsiveContainer>
          <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 8, padding: "12px 16px", marginTop: 16, fontSize: 12, color: "#78350f" }}>
            <strong>Key insight:</strong> At L1–L2, costs are low but so is value — you're spending mostly on rework and frustration. The value curve begins to outpace cost at L3, and the gap widens significantly at L4–L5 for team-scale projects. For solo developers, L4 may be the ceiling where cost-to-value is optimal.
          </div>
        </>
      )}

      {view === "rework" && (
        <>
          <p style={{ fontSize: 12, color: "#64748b", marginBottom: 12 }}>Rework cost and quality risk drop sharply as maturity increases — the hidden costs of staying at lower levels.</p>
          <ResponsiveContainer width="100%" height={320}>
            <ComposedChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="level" tick={{ fontSize: 12, fill: "#64748b" }} />
              <YAxis tick={{ fontSize: 11, fill: "#64748b" }} domain={[0, 100]} label={{ value: "Relative risk / cost", angle: -90, position: "insideLeft", offset: 10, style: { fontSize: 11, fill: "#94a3b8" } }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="rework" name="Rework cost (regeneration cycles, bugs)" stroke="#be123c" fill="#fecdd3" strokeWidth={2.5} />
              <Line type="monotone" dataKey="qualityRisk" name="Quality & compliance risk" stroke="#dc2626" strokeWidth={2.5} strokeDasharray="6 3" dot={{ r: 5, fill: "#dc2626" }} />
            </ComposedChart>
          </ResponsiveContainer>
          <div style={{ background: "#fff1f2", border: "1px solid #fecdd3", borderRadius: 8, padding: "12px 16px", marginTop: 16, fontSize: 12, color: "#881337" }}>
            <strong>Key insight:</strong> The rework and risk curves tell the story lower levels don't advertise. L1 looks cheap upfront but carries a 90/100 rework burden — meaning most developer time is spent fixing or regenerating rather than shipping. In public health and government contexts, the quality risk line alone justifies moving to at least L3, where traceable specs make audits possible.
          </div>
        </>
      )}
    </div>
  );
}
