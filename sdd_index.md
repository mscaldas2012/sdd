# SDD Maturity Level — Research Index
> AI-Driven Development Maturity Model | Public Health & Government Focus  
> Produced: May 2026 | Audience: Developers, PMs, Program Managers

---

## What This Research Covers

A complete framework for understanding, measuring, and advancing AI-driven software development maturity — from ad-hoc vibe coding to fully autonomous AI systems. Anchored in public health compliance requirements (HIPAA, NIST AI RMF, Section 508, FedRAMP, CDC, HL7/FHIR) and grounded in real tools and workflows.

---

## Artifacts

### 1. AI-Driven Development Maturity Model
**Type:** SVG diagram  
**Purpose:** Visual overview of the five-level maturity model as staggered bars, showing progression from exploratory to orchestrated delivery.

**Levels:**
| Level | Name | Also known as |
|---|---|---|
| L1 | Exploratory AI Development | Vibe coding |
| L2 | AI Operational Literacy | In situ skills |
| L3 | Spec-Driven AI Development | e.g. OpenSpec |
| L4 | Governed AI Engineering | e.g. SpecKit |
| L5 | AI-Orchestrated Delivery Systems | e.g. BMAD |

**Key insight:** Each level represents a different relationship between human and AI — not just a different tool. Tooling adoption does not equal maturity level.

---

### 2. SpecKit Workflow Diagram
**Type:** SVG diagram  
**Purpose:** Visual flow of SpecKit's phase-gated workflow.

**Workflow:** `/speckit.specify` → Gate 1 → `/speckit.plan` → Gate 2 → `/speckit.tasks` → `/speckit.analyze` (optional) → `/speckit.implement`

**Key insight:** Human approve/reject gates at every phase transition. A 0% reject rate means gates are being rubber-stamped. TDD enforced structurally — tests appear before implementation in tasks.md.

---

### 3. OpenSpec Workflow Diagram
**Type:** SVG diagram  
**Purpose:** Visual flow of OpenSpec's propose → apply → archive cycle.

**Workflow:** Propose (change folder) → Apply (implement against spec) → Archive (merge into living spec)

**Key insight:** No rigid phase gates — any artifact can be updated at any time. Delta-first design makes it brownfield-native. Each archived change builds institutional memory in `openspec/specs/`.

---

### 4. BMAD Workflow Diagram
**Type:** SVG diagram  
**Purpose:** Visual flow of BMAD's multi-agent agile delivery model.

**Workflow:** Analyst → Gate → PM → Gate → Architect → Gate → Developer + QA → Gate → Ship

**Key insight:** Each agent produces a formal artifact that is the next agent's input. Source code is regenerable output; the artifact chain is the system of record. Scale-adaptive from bug fix to enterprise.

---

### 5. Tool Comparison Table — OpenSpec vs SpecKit vs BMAD
**Type:** Interactive React table (3 tabs)  
**Purpose:** Side-by-side comparison of the three primary SDD tools across functionality, pros, and cons.

**Tabs:** Functionality | Pros | Cons

**Key insights:**
- OpenSpec wins on speed and flexibility; relies on developer discipline
- SpecKit hits the solo/pair sweet spot with enough rigor to prevent AI entropy
- BMAD is overkill for solo work but unmatched for team-scale governed delivery
- Token cost at L5 (BMAD) is 5–10× higher than single-agent workflows

---

### 6. Maturity Model Characteristics Table
**Type:** Interactive React table (8 tabs)  
**Purpose:** Comprehensive characteristics of all five maturity levels across eight dimensions.

**Tabs:** Process | Context & Memory | AI Behaviour | Team & Scale | Tools | Human Skills | Tradeoffs | Metrics

**Key insights:**
- **Human Skills tab:** The mindset shift at each level is as important as the tooling. L1→L2 is "I engineer the context." L3→L4 is "process prevents entropy." L5 is "I direct an AI team."
- **Tools tab:** L2 tools include Cursor, Windsurf, Claude Code, AGENTS.md standard. L5 tools include BMAD, CrewAI, LangGraph, Devin/Windsurf 2.0.
- **Metrics tab:** Readiness-to-advance signals are defined per level. Key: context files stable for 2+ sprints (L2→L3); gate reject rate 10–30% (L3→L4); QA agent catch rate > manual review (L4→L5).

---

### 7. Cost & Value Curve
**Type:** Interactive React chart (3 views)  
**Purpose:** Visualizes the cost, value, rework, and risk tradeoffs across maturity levels.

**Views:** Cost Breakdown | Cost vs Value | Rework & Risk

**Key insights:**
- Token/API cost is relatively flat until L5, where multi-agent orchestration spikes it 5–10×
- The value crossover — where predictability outpaces cost — happens at L3–L4
- **Rework & Risk view is the most important for public health audiences:** L1 carries a 90/100 rework burden and 95/100 quality risk score. L4 is the first level where both drop meaningfully.
- L1 looks cheap; it is not. Rework is the hidden cost.

---

### 8. Governance & Compliance Table
**Type:** Interactive React table (2 views)  
**Purpose:** Maps compliance risk across six regulatory frameworks × five maturity levels.

**Frameworks:** HIPAA/PHI | NIST AI RMF | Section 508 | FedRAMP/FISMA | CDC Standards | HL7/FHIR

**Views:** Risk Heatmap (color-coded) | Detailed Table (expandable per cell)

**Key insights:**
- **L4 is the minimum viable compliance level** for any system touching PHI, federal reporting, or public health guidance
- L1–L2 should never be used for systems touching patient data or public health guidance
- FedRAMP/FISMA risk stays elevated even at L5 — multi-agent orchestration increases attack surface
- Section 508 continuous monitoring is one of the earliest viable L6 patterns (achievable now)
- CDC reporting compliance and FHIR validation are the highest-value early L6 use cases for public health

---

### 9. Team Change Management — Roadmap & Playbook
**Type:** Interactive React (2 views)  
**Purpose:** Practical guidance for project managers and team leads navigating maturity transitions.

**Views:** Transition Roadmap (overview table) | Transition Playbook (per-transition detail cards)

**Transitions covered:** L1→L2 | L2→L3 | L3→L4 | L4→L5

**Each transition includes:**
- Trigger signal (when to move)
- PM actions + team actions
- Ready-to-advance criteria
- Compliance note
- Barrier handling: overhead resistance, security/compliance concerns, skip risk

**Key insights:**
- The L2→L3 skip is the most common failure — teams adopt SpecKit before learning to write good specs
- The L3→L5 skip is the most dangerous — agent errors compound without spec discipline
- A 10–30% gate reject rate at L4 is healthy; 0% means process theater
- **Rule for program managers:** Never approve a level skip without documenting the risk assumption explicitly

---

### 10. Level 6 — Autonomous AI Systems
**Type:** Interactive React (4 tabs)  
**Purpose:** Horizon-scanning and practical framing of L6 for public health audiences.

**Tabs:** Characteristics | Adoption Timeline | Prerequisites from L5 | Compliance Posture

**L6 characteristics covered (relevant to public health):**
- Continuous compliance monitoring (HIPAA, FHIR, 508)
- Human-in-the-loop only for exception handling
- AI-driven incident response and self-healing systems

**Key insights:**
- L6 is not a tool you adopt — it's a capability that emerges from stable L4–L5 discipline
- Public health/government adoption timeline: 3–5 years for compliance monitoring; 5–10 years for clinical systems
- Every autonomous action must produce a dated, signed artifact trail — non-negotiable in federal contexts
- HIPAA is the hardest boundary: PHI + autonomous action = highest risk combination
- Teams building good artifact chains at L5 today are unknowingly laying the L6 foundation

---

### 11. Full Tools Landscape by Maturity Level
**Type:** Interactive React (tabbed by level, filterable by tag)  
**Purpose:** Complete catalog of AI development tools mapped to each maturity level. Updated May 2026.

**Coverage:** 35+ tools across L1–L6

**Notable entries:**
- **L2:** Cursor ($2B ARR, largest AI IDE), Windsurf (Cognition acquisition Dec 2025), Claude Code (87.6% SWE-bench Verified), AGENTS.md emerging standard
- **L3:** OpenSpec, Kiro (AWS spec-driven IDE), RPI workflow convention
- **L4:** SpecKit, Kiro (advanced), Augment Code, Amp (Sourcegraph spinout 2025)
- **L5:** BMAD, Devin/Windsurf 2.0 (Agent Command Center), GitHub Copilot Agent Mode, CrewAI, LangGraph
- **L6:** Devin 3 (90%+ SWE-bench, early 2026), Dependabot (production-ready L6 for dependency tasks), GitHub Copilot Autofix

---

### 12. Generic Workflows by Maturity Level (Interactive)
**Type:** Interactive React (tabbed by level, 3 sub-views each)  
**Purpose:** Tool-agnostic workflow descriptions for all six levels.

**Sub-views per level:** Workflow (step-by-step clickable) | Key Dynamics | Anti-patterns

**Key dynamics tracked per level:**
- Human role
- AI role
- Context model
- Quality control mechanism
- Primary failure mode

---

### 13. Maturity Level Flow Diagrams
**Type:** Interactive React rendering inline SVGs  
**Purpose:** Visual flowchart for each maturity level showing the actual process flow, decision gates, feedback loops, and human/AI handoffs.

**Color coding (consistent across all diagrams):**
| Color | Meaning |
|---|---|
| Red/coral | Human action |
| Green/teal | AI action |
| Purple | AI agent (L5) |
| Amber | Decision gate or review |
| Blue | System/automated |
| Gray | Output/artifact |
| Red dashed | Reject/feedback loop |

**Key visual insight:** The human/AI color ratio shifts dramatically across levels. L1 is mostly coral (human retrying). L5 is mostly purple (agents acting). L6 is almost entirely teal with a single coral policy node at the periphery.

---

## Core Concepts Reference

### The Two Critical Transition Points
1. **L1 → L2:** Developer stops being a passive prompter and becomes an intentional context engineer. This is the most important mindset shift in the entire model.
2. **L3 → L4:** AI shifts from creative collaborator to constrained executor. Process discipline replaces developer trust as the quality mechanism.

### The Maturity vs. Tooling Distinction
> "You can use BMAD at Level 1 if you're not doing it right."

Tool adoption ≠ maturity level. Maturity is measured by:
- Whether specs exist before code
- Whether gates are real (reject rate > 0%)
- Whether context persists across sessions and developers
- Whether a new team member can understand the codebase from repo artifacts alone

### The Compliance Floor for Public Health
**Level 4 (Governed AI Engineering)** is the minimum viable level for:
- Systems handling PHI
- Federal reporting systems
- Public health guidance generation
- Any system subject to HIPAA, CDC data standards, or HL7/FHIR

Level 3 is acceptable for non-PHI, non-clinical tools with manual validation layered on top.

### The Self-Assessment (5 questions)
Use these to locate your team honestly:
1. Do you re-explain your project to AI every session?
2. Do you have a shared context file your whole team uses?
3. Is there a spec written before any code starts?
4. Has a human ever rejected an AI-generated plan before implementation?
5. Could a new team member understand a past change from the repo alone?

**Scoring:** Mostly no = L1–L2. Some yes = L2–L3. Mostly yes = L3–L4. All yes with evidence = L4+.

---

## Recommended Reading Order

For a **developer** new to this research:
1. Maturity Model diagram → Characteristics Table (Process + Tools tabs) → Flow Diagrams → Tool Comparison

For a **PM or program manager:**
1. Maturity Model diagram → Cost & Value Curve → Governance & Compliance → Change Management Playbook

For **presentation preparation:**
1. Maturity Model → Cost Curve (Rework & Risk view) → Governance Heatmap → Change Management (one transition) → Self-assessment questions

---

*Research produced in a single Claude.ai session. All artifacts are interactive and live in the SDD Maturity Level project.*
