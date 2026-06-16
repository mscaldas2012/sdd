import { useState } from "react";

const levels = [
  {
    id: "l1", level: "Level 1", name: "Exploratory AI Development", aka: "Vibe Coding",
    color: { header: "#be123c", light: "#fff1f2", border: "#fecdd3", text: "#881337", arrow: "#be123c" },
    tagline: "AI writes code. Human judges the output.",
    description: "No process, no persistent context, no enforcement. The developer prompts, evaluates, and regenerates. Quality depends on session luck and prompt instinct.",
    workflow: [
      { id: "idea", label: "Have an idea", type: "human", detail: "Developer has a feature or fix in mind. No formal requirement. No written spec." },
      { id: "prompt", label: "Write a prompt", type: "human", detail: "Developer describes the task in natural language directly to the AI. Quality depends entirely on prompt instinct." },
      { id: "generate", label: "AI generates code", type: "ai", detail: "AI produces output based on the prompt and its training data. No project context beyond what's in the chat window." },
      { id: "judge", label: "Human judges output", type: "human", detail: "Developer reads the output and decides: good enough, needs tweaking, or completely wrong." },
      { id: "retry", label: "Retry or accept", type: "decision", detail: "If wrong: re-prompt, often with 'that's not right, try again'. If acceptable: copy-paste into codebase." },
      { id: "paste", label: "Paste into codebase", type: "human", detail: "Code is manually inserted. No traceability. No test. No review process." },
    ],
    loops: [{ from: "retry", to: "prompt", label: "re-prompt" }],
    antipatterns: [
      "Prompts written differently each session — inconsistent results",
      "No context about the codebase — AI generates generic, non-fitting code",
      "Regenerating 5–10 times per feature — hidden time cost",
      "Pasting AI code without understanding it — technical debt accumulates silently",
    ],
    dynamics: [
      { label: "Human role", value: "Prompt writer + output judge" },
      { label: "AI role", value: "Unconstrained code generator" },
      { label: "Context", value: "Session-only — resets every conversation" },
      { label: "Quality control", value: "Human eyeballing only" },
      { label: "Failure mode", value: "Infinite retry loops, inconsistent output" },
    ],
  },
  {
    id: "l2", level: "Level 2", name: "AI Operational Literacy", aka: "In Situ Skills",
    color: { header: "#b45309", light: "#fffbeb", border: "#fde68a", text: "#78350f", arrow: "#b45309" },
    tagline: "Developer engineers the context. AI becomes more predictable.",
    description: "The developer stops re-explaining the project every session. Context files (CLAUDE.md, .cursorrules, AGENTS.md) act as persistent instructions. Prompt libraries reduce variability. Output quality becomes more consistent — not because AI got smarter, but because the context got better.",
    workflow: [
      { id: "context", label: "Build context files", type: "human", detail: "Developer creates CLAUDE.md / .cursorrules / AGENTS.md. Documents: coding conventions, architecture patterns, do/don't rules, approved tools, data handling policies." },
      { id: "task", label: "Define task intent", type: "human", detail: "Developer frames the task with intent — not just 'add a login button' but 'add a login button consistent with our auth pattern in /src/auth'." },
      { id: "inject", label: "Context injected automatically", type: "system", detail: "IDE or tool injects context files into the AI's prompt window automatically. AI now 'knows' the project conventions without re-explanation." },
      { id: "generate", label: "AI generates code", type: "ai", detail: "AI produces output shaped by the context files. Style, patterns, and constraints are respected more consistently." },
      { id: "review", label: "Human reviews output", type: "human", detail: "Developer reviews for correctness and convention adherence. Fewer surprises than L1 — the context files did work." },
      { id: "refine", label: "Refine or accept", type: "decision", detail: "If wrong: adjust context file or prompt — fix the root cause, not just this instance. If good: commit." },
      { id: "update", label: "Update context files", type: "human", detail: "After every failure pattern, developer updates CLAUDE.md. Context files grow smarter over time — this is the compounding value of L2." },
    ],
    loops: [
      { from: "refine", to: "task", label: "retry with better prompt" },
      { from: "update", to: "context", label: "context improves over time" },
    ],
    antipatterns: [
      "Context files written once and never updated — they drift and become noise",
      "Personal CLAUDE.md not shared with team — knowledge stays siloed",
      "PHI or sensitive data accidentally included in context files passed to AI",
      "Developer mistakes 'AI follows style' for 'AI is correct' — context ≠ validation",
    ],
    dynamics: [
      { label: "Human role", value: "Context architect + output reviewer" },
      { label: "AI role", value: "Guided assistant — constrained by context files" },
      { label: "Context", value: "Persistent across sessions via files in repo" },
      { label: "Quality control", value: "Context files + human review" },
      { label: "Failure mode", value: "Context drift, siloed knowledge, false confidence" },
    ],
  },
  {
    id: "l3", level: "Level 3", name: "Spec-Driven AI Development", aka: "Lightweight SDD",
    color: { header: "#1d4ed8", light: "#eff6ff", border: "#bfdbfe", text: "#1e3a8a", arrow: "#1d4ed8" },
    tagline: "Specs become the source of truth. Changes are traceable.",
    description: "Before any code is written, a spec delta documents what is being built and why. The AI implements against the spec. When done, the spec is archived — becoming institutional memory. The loop repeats for every change. Context is no longer personal; it lives in the repo.",
    workflow: [
      { id: "propose", label: "Write a spec delta", type: "human", detail: "Developer writes a short spec (proposal + design + tasks) for the change. ~250 lines. Intent, constraints, and acceptance criteria are explicit. This is the source of truth." },
      { id: "align", label: "Align on spec", type: "human", detail: "Developer reviews the spec before handing it to AI. Is the intent clear? Are the boundaries right? Catches ambiguity before it becomes bad code." },
      { id: "implement", label: "AI implements against spec", type: "ai", detail: "AI reads the spec and implements. Scope is bounded by the spec — the AI can't drift into unrelated areas because the spec defines what done looks like." },
      { id: "verify", label: "Verify against spec", type: "human", detail: "Developer checks: does the implementation match the spec? Not 'does it look right' — but 'does it do what the spec said it would do?'" },
      { id: "decision", label: "Accept or revise spec", type: "decision", detail: "If wrong: was the spec bad or was the implementation bad? Fix the right thing. If good: proceed to archive." },
      { id: "archive", label: "Archive the change", type: "human", detail: "Completed spec delta is merged into the main spec folder. The archive is institutional memory — any future developer (or AI) can understand why this code exists." },
    ],
    loops: [{ from: "decision", to: "propose", label: "revise spec if intent was wrong" }],
    antipatterns: [
      "Specs too vague — AI ignores them and reverts to vibe coding behavior",
      "Specs too detailed — over-constrain AI, losing the speed benefit",
      "Skipping the archive step — institutional memory never builds up",
      "Using specs as tickets, not intent documents — missing the why",
    ],
    dynamics: [
      { label: "Human role", value: "Spec author + intent verifier + archivist" },
      { label: "AI role", value: "Spec executor — bounded by change delta" },
      { label: "Context", value: "Spec files in repo — shared, versioned, traceable" },
      { label: "Quality control", value: "Spec alignment check + archive discipline" },
      { label: "Failure mode", value: "Vague specs, skipped archives, spec-as-ticket confusion" },
    ],
  },
  {
    id: "l4", level: "Level 4", name: "Governed AI Engineering", aka: "Phase-Gated SDD",
    color: { header: "#0f766e", light: "#f0fdfa", border: "#99f6e4", text: "#134e4a", arrow: "#0f766e" },
    tagline: "Process enforces quality. Gates prevent entropy. Human is the governor.",
    description: "Spec-driven development gains enforcement. A constitution defines AI behavioral rules. Every phase transition requires human approval — the AI cannot proceed without it. Tests are written before implementation. Quality is not hoped for; it is gated.",
    workflow: [
      { id: "constitution", label: "Define constitution", type: "human", detail: "Team writes constitution.md: approved AI models, data handling rules (PHI exclusions), coding standards, compliance requirements (HIPAA, 508). This is the AI governance policy document." },
      { id: "specify", label: "AI generates spec", type: "ai", detail: "Developer describes intent. AI generates a formal specification document — requirements, scope, constraints, edge cases. Shaped by constitution rules." },
      { id: "gate1", label: "Gate 1: Review spec", type: "gate", detail: "Human reviews and approves or rejects the spec. A 10–30% reject rate is healthy — it means gates are real. 0% means rubber-stamping. Constitution violations are caught here." },
      { id: "plan", label: "AI generates plan", type: "ai", detail: "AI produces implementation plan: architecture decisions, tech stack, file structure, dependency analysis. Constrained by approved spec and constitution." },
      { id: "gate2", label: "Gate 2: Review plan", type: "gate", detail: "Human reviews technical approach. Catches over-engineering, bad dependencies, security risks, compliance gaps before any code is written." },
      { id: "tasks", label: "AI generates task list", type: "ai", detail: "AI breaks plan into ordered tasks. Parallel tasks marked. Test tasks appear before implementation tasks — TDD enforced structurally, not by hope." },
      { id: "implement", label: "AI implements task by task", type: "ai", detail: "AI implements each task against the approved plan. Tests written first. Scope is bounded by the task list — no creative detours." },
      { id: "gate3", label: "Gate 3: Review output", type: "gate", detail: "Human verifies implementation matches spec and plan. Constitution compliance checked. Tests pass. If anything fails: rework loop, not forward progress." },
    ],
    loops: [
      { from: "gate1", to: "specify", label: "reject → regenerate spec" },
      { from: "gate2", to: "plan", label: "reject → revise plan" },
      { from: "gate3", to: "implement", label: "rework → re-implement" },
    ],
    antipatterns: [
      "Gates rubber-stamped — 0% reject rate means process theater, not governance",
      "Constitution written once and never updated — rules don't grow with the team's learning",
      "TDD mandated in tasks.md but tests written after — enforcement gaps",
      "Reviewers approve specs they don't understand — domain knowledge gap masquerading as governance",
    ],
    dynamics: [
      { label: "Human role", value: "Governor — approves/rejects at each gate" },
      { label: "AI role", value: "Constrained executor — constitution + gates limit behavior" },
      { label: "Context", value: "Constitution + spec + plan + tasks — all in repo" },
      { label: "Quality control", value: "Phase gates + TDD + constitution enforcement" },
      { label: "Failure mode", value: "Gate theater, constitution drift, domain knowledge gaps in review" },
    ],
  },
  {
    id: "l5", level: "Level 5", name: "AI-Orchestrated Delivery", aka: "Multi-Agent SDD",
    color: { header: "#6d28d9", light: "#f5f3ff", border: "#ddd6fe", text: "#4c1d95", arrow: "#6d28d9" },
    tagline: "Specialized agents collaborate. Artifacts are the contracts. Human directs, not executes.",
    description: "A team of specialized AI agents mirrors a real agile team. Each agent has a defined role, produces a formal artifact, and hands off to the next. Humans set policy, review gates, and handle escalations. Documentation is the source of truth — code is the output, not the record.",
    workflow: [
      { id: "brief", label: "Human sets direction", type: "human", detail: "Product owner defines the goal, constraints, compliance requirements, and success criteria. This is the only 'free-form' human input — everything downstream is structured." },
      { id: "analyst", label: "Analyst agent", type: "ai", detail: "Researches requirements, interviews stakeholders (via structured prompts), and produces brief.md. Includes user needs, market context, problem definition, and scope boundaries." },
      { id: "g1", label: "Gate: brief review", type: "gate", detail: "Human approves brief.md before proceeding. Is the problem well-defined? Is scope appropriate? Does it reflect compliance requirements?" },
      { id: "pm", label: "PM agent", type: "ai", detail: "Translates brief into prd.md: epics, user stories with acceptance criteria, prioritization. Produces the structured backlog." },
      { id: "g2", label: "Gate: PRD review", type: "gate", detail: "Human reviews user stories and acceptance criteria. Stories must be independently testable and compliance-annotated." },
      { id: "architect", label: "Architect agent", type: "ai", detail: "Designs system architecture, makes tech decisions, documents in architecture.md. Considers security boundaries, data flows, FHIR/HIPAA constraints if applicable." },
      { id: "g3", label: "Gate: architecture review", type: "gate", detail: "Human reviews technical approach. FedRAMP boundaries, PHI data flows, accessibility architecture all validated here." },
      { id: "dev", label: "Developer agent", type: "ai", detail: "Implements story by story against architecture.md and prd.md. Self-validates against acceptance criteria before handoff. Generates tests." },
      { id: "qa", label: "QA agent", type: "ai", detail: "Independently verifies each story. Runs automated tests, accessibility checks, FHIR validation, regression suite. Catches what developer agent missed." },
      { id: "g4", label: "Gate: release review", type: "gate", detail: "Human reviews QA agent report. Approves or escalates. Exception handling — not routine review — is the human's job at this level." },
      { id: "ship", label: "Delivery", type: "output", detail: "Governed, auditable, traceable delivery. Full artifact chain from brief → code. Every decision documented. Every compliance check logged." },
    ],
    loops: [
      { from: "g1", to: "analyst", label: "revise brief" },
      { from: "g2", to: "pm", label: "revise PRD" },
      { from: "g3", to: "architect", label: "revise architecture" },
      { from: "g4", to: "dev", label: "rework story" },
    ],
    antipatterns: [
      "Agent errors compound — bad architect.md causes bad dev output causes bad QA baseline",
      "Declaring L5 because you use the tool — without stable artifact discipline, it's L2 in disguise",
      "Token costs spiral — multi-agent orchestration burns 5–10× more than single-agent",
      "Gates become bottlenecks — human review can't keep up with agent throughput at scale",
    ],
    dynamics: [
      { label: "Human role", value: "Director + policy setter + exception handler" },
      { label: "AI role", value: "Specialized agent team — each with distinct persona and artifact" },
      { label: "Context", value: "Full artifact chain — each artifact is the next agent's context" },
      { label: "Quality control", value: "Agent-checks-agent + human gates at phase transitions" },
      { label: "Failure mode", value: "Compounding agent errors, token cost spiral, gate bottlenecks" },
    ],
  },
  {
    id: "l6", level: "Level 6", name: "Autonomous AI Systems", aka: "Horizon (3–10 years)",
    color: { header: "#0f172a", light: "#f8fafc", border: "#e2e8f0", text: "#0f172a", arrow: "#334155" },
    tagline: "AI initiates, executes, monitors, and remediates. Human governs policy and handles exceptions.",
    description: "The development loop closes without human initiation. AI detects need (monitoring signal, failed validation, new compliance requirement), plans a response, implements, self-validates, and logs. Humans are paged only for policy-boundary decisions or confidence-threshold failures.",
    workflow: [
      { id: "policy", label: "Human defines policy boundaries", type: "human", detail: "The primary human contribution: defining what AI may and may not do autonomously. Approved remediation playbooks, confidence thresholds, escalation triggers, compliance boundaries. Written once, governs continuously." },
      { id: "signal", label: "AI detects signal", type: "ai", detail: "Monitoring agent detects a trigger: failing health check, schema drift, CDC reporting validation failure, accessibility regression, dependency vulnerability, performance degradation." },
      { id: "assess", label: "AI assesses against policy", type: "ai", detail: "Orchestrator agent checks the signal against approved policy playbooks. Is this within autonomous remediation scope? Is confidence above threshold? Is PHI involved (hard stop)?" },
      { id: "decision", label: "Escalate or proceed", type: "decision", detail: "Within policy + high confidence: proceed autonomously. Outside policy OR low confidence OR PHI boundary: escalate to human immediately with full context." },
      { id: "escalate", label: "Human exception review", type: "human", detail: "Human receives a structured escalation: signal detected, policy assessment, proposed action, confidence score, compliance flags. Human approves, modifies, or overrides." },
      { id: "plan", label: "AI plans remediation", type: "ai", detail: "Planner agent produces a remediation plan from the approved playbook. Scoped tightly — no creative interpretation. Produces dated, signed artifact before any action." },
      { id: "execute", label: "AI executes autonomously", type: "ai", detail: "Executor agent implements the plan. Every action logged with timestamp, model used, confidence score, and artifact produced. Audit trail is non-negotiable." },
      { id: "validate", label: "AI self-validates", type: "ai", detail: "Validation agent independently verifies the remediation worked. Runs compliance checks (FHIR, 508, HIPAA boundary). If validation fails: halt, log, escalate." },
      { id: "log", label: "Resolution artifact produced", type: "output", detail: "Dated resolution report logged: what was detected, what was done, validation result, compliance status. Human receives report — not an alert. This is the audit evidence." },
    ],
    loops: [
      { from: "decision", to: "escalate", label: "outside policy → human" },
      { from: "validate", to: "escalate", label: "validation fails → escalate" },
    ],
    antipatterns: [
      "Autonomous action on PHI without pre-approved, audited playbook — HIPAA violation risk",
      "No audit artifact produced per action — non-compliant in federal/health contexts",
      "Open-ended agent reasoning instead of playbook execution — unpredictable remediation",
      "Confidence thresholds not defined — AI proceeds when it should escalate",
    ],
    dynamics: [
      { label: "Human role", value: "Policy author + exception handler + audit reviewer" },
      { label: "AI role", value: "Autonomous monitor, planner, executor, and validator" },
      { label: "Context", value: "Policy playbooks + live monitoring signals + artifact chain" },
      { label: "Quality control", value: "Autonomous self-validation + confidence thresholds + mandatory escalation triggers" },
      { label: "Failure mode", value: "Playbook gaps, confidence miscalibration, PHI boundary violations, audit trail gaps" },
    ],
  },
];

const nodeColors = {
  human: { bg: "#dbeafe", border: "#1d4ed8", text: "#1e3a8a", label: "Human" },
  ai: { bg: "#f0fdf4", border: "#16a34a", text: "#14532d", label: "AI" },
  gate: { bg: "#fef3c7", border: "#d97706", text: "#78350f", label: "Gate" },
  system: { bg: "#f5f3ff", border: "#7c3aed", text: "#4c1d95", label: "System" },
  decision: { bg: "#fff7ed", border: "#ea580c", text: "#7c2d12", label: "Decision" },
  output: { bg: "#f0fdf4", border: "#0f766e", text: "#134e4a", label: "Output" },
};

const NodeBadge = ({ type }) => {
  const c = nodeColors[type];
  return (
    <span style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}`, borderRadius: 20, padding: "1px 8px", fontSize: 10, fontWeight: 700 }}>{c.label}</span>
  );
};

const WorkflowNode = ({ node, levelColor, isLast }) => {
  const [open, setOpen] = useState(false);
  const c = nodeColors[node.type];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", borderRadius: 8, border: `1.5px solid ${node.type === "gate" ? c.border : levelColor.border}`,
          background: node.type === "gate" ? c.bg : node.type === "output" ? levelColor.light : "#fff",
          padding: "10px 14px", cursor: "pointer",
          boxShadow: open ? `0 0 0 2px ${levelColor.border}` : "0 1px 3px rgba(0,0,0,0.05)",
          transition: "box-shadow 0.15s",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontWeight: 700, fontSize: 13, color: "#1e293b" }}>{node.label}</span>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <NodeBadge type={node.type} />
            <span style={{ fontSize: 11, color: "#94a3b8" }}>{open ? "▲" : "▼"}</span>
          </div>
        </div>
        {open && (
          <div style={{ marginTop: 8, fontSize: 12, color: "#475569", lineHeight: 1.6, borderTop: "1px solid #f1f5f9", paddingTop: 8 }}>
            {node.detail}
          </div>
        )}
      </div>
      {!isLast && (
        <div style={{ width: 2, height: 20, background: levelColor.border, opacity: 0.5 }} />
      )}
    </div>
  );
};

export default function App() {
  const [activeLevel, setActiveLevel] = useState("l1");
  const [view, setView] = useState("workflow");

  const level = levels.find(l => l.id === activeLevel);

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1e293b", marginBottom: 4 }}>Generic Workflows by AI Maturity Level</h2>
      <p style={{ fontSize: 12, color: "#64748b", marginBottom: 16 }}>Tool-agnostic workflows showing the dynamics at each maturity level. Click any step to expand.</p>

      {/* Level selector */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
        {levels.map(l => (
          <button key={l.id} onClick={() => setActiveLevel(l.id)} style={{
            padding: "6px 12px", borderRadius: 6, border: "none", cursor: "pointer",
            fontWeight: 600, fontSize: 11,
            background: activeLevel === l.id ? l.color.header : "#e2e8f0",
            color: activeLevel === l.id ? "#fff" : "#475569",
            transition: "all 0.15s",
          }}>{l.level}</button>
        ))}
      </div>

      {/* Level header */}
      <div style={{ background: level.color.header, borderRadius: 10, padding: "16px 20px", marginBottom: 16, color: "#fff" }}>
        <div style={{ fontSize: 10, opacity: 0.7, textTransform: "uppercase", letterSpacing: "0.07em" }}>{level.level} · {level.aka}</div>
        <div style={{ fontSize: 18, fontWeight: 800, marginTop: 3 }}>{level.name}</div>
        <div style={{ fontSize: 13, fontStyle: "italic", opacity: 0.85, marginTop: 4 }}>"{level.tagline}"</div>
        <div style={{ fontSize: 12, opacity: 0.75, marginTop: 8, lineHeight: 1.6 }}>{level.description}</div>
      </div>

      {/* Sub-tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {[{ id: "workflow", label: "Workflow" }, { id: "dynamics", label: "Key Dynamics" }, { id: "antipatterns", label: "Anti-patterns" }].map(v => (
          <button key={v.id} onClick={() => setView(v.id)} style={{
            padding: "5px 14px", borderRadius: 6, border: "none", cursor: "pointer",
            fontWeight: 600, fontSize: 12,
            background: view === v.id ? level.color.header : "#e2e8f0",
            color: view === v.id ? "#fff" : "#475569",
          }}>{v.label}</button>
        ))}
      </div>

      {/* Workflow view */}
      {view === "workflow" && (
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          {/* Node legend */}
          <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
            {Object.entries(nodeColors).map(([k, c]) => (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 5, background: c.bg, border: `1px solid ${c.border}`, borderRadius: 20, padding: "2px 10px" }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: c.text }}>{c.label}</span>
              </div>
            ))}
          </div>

          {/* Steps */}
          {level.workflow.map((node, i) => (
            <WorkflowNode key={node.id} node={node} levelColor={level.color} isLast={i === level.workflow.length - 1} />
          ))}

          {/* Loop arrows */}
          {level.loops && level.loops.length > 0 && (
            <div style={{ marginTop: 16, background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 8, padding: "10px 14px" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#c2410c", marginBottom: 6 }}>↩ Feedback loops</div>
              {level.loops.map((loop, i) => (
                <div key={i} style={{ fontSize: 12, color: "#7c2d12", marginBottom: 3 }}>
                  <strong>{loop.from}</strong> → <strong>{loop.to}</strong>
                  <span style={{ color: "#9a3412", fontStyle: "italic" }}> — {loop.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Dynamics view */}
      {view === "dynamics" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {level.dynamics.map((d, i) => (
            <div key={i} style={{ background: "#fff", border: `1px solid ${level.color.border}`, borderRadius: 8, padding: "12px 14px" }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: level.color.text, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>{d.label}</div>
              <div style={{ fontSize: 13, color: "#1e293b", fontWeight: 500, lineHeight: 1.5 }}>{d.value}</div>
            </div>
          ))}

          {/* Maturity progression note */}
          <div style={{ gridColumn: "1 / -1", background: level.color.light, border: `1px solid ${level.color.border}`, borderRadius: 8, padding: "12px 14px" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: level.color.text, marginBottom: 6 }}>What changes when you move up from this level</div>
            <div style={{ fontSize: 12, color: level.color.text, lineHeight: 1.6 }}>
              {level.id === "l1" && "Moving to L2: developer stops restarting every session from scratch. Context files become the persistent memory the AI was missing."}
              {level.id === "l2" && "Moving to L3: context files are personal and informal. Specs formalize intent into repo artifacts that any developer — or AI — can read and act on."}
              {level.id === "l3" && "Moving to L4: specs exist but there's no enforcement. Phase gates and a constitution make the process systematic — quality is gated, not hoped for."}
              {level.id === "l4" && "Moving to L5: a single AI working sequentially becomes a team of specialized agents working in defined roles. Human throughput is no longer the bottleneck."}
              {level.id === "l5" && "Moving to L6: human initiates every task. At L6, monitoring agents initiate based on signals. Human intervention shifts from routine to exception-only."}
              {level.id === "l6" && "This is the current frontier. The infrastructure being built at L4–L5 today — artifact chains, governance policies, QA agents — is what makes L6 safe and auditable."}
            </div>
          </div>
        </div>
      )}

      {/* Anti-patterns view */}
      {view === "antipatterns" && (
        <div>
          <p style={{ fontSize: 12, color: "#64748b", marginBottom: 12 }}>The most common failure modes at this level — what goes wrong when the right habits aren't in place.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {level.antipatterns.map((ap, i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid #fecdd3", borderLeft: "4px solid #dc2626", borderRadius: 8, padding: "12px 16px", display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ fontSize: 18, lineHeight: 1 }}>⚠</span>
                <div style={{ fontSize: 13, color: "#1e293b", lineHeight: 1.6 }}>{ap}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, background: "#f0fdf4", border: "1px solid #86efac", borderRadius: 8, padding: "12px 14px", fontSize: 12, color: "#166534" }}>
            <strong>For public health teams:</strong> Anti-patterns at L1–L2 carry compliance risk, not just quality risk. Accidentally including PHI in a prompt or context file, or trusting AI-generated CDC statistics without validation, can have regulatory and public safety consequences — not just rework.
          </div>
        </div>
      )}
    </div>
  );
}
