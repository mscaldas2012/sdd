# From Vibe Coding to Governed AI Engineering: A Maturity Model for Developers Who Ship Real Things

*May 2026 | For developers, project managers, and anyone building software with AI in the loop*

---

Most developers using AI today are doing one of two things: either chatting with Claude or ChatGPT and pasting the output into their codebase, or using a tool like Cursor or Windsurf with some context files set up. Both approaches work. Both also have a ceiling.

This post lays out a five-level maturity model for AI-driven development, compares the three most significant spec-driven tools available today (OpenSpec, SpecKit, and BMAD), and gives practical guidance for moving from where you are to where you need to be, depending on what you are building.

If you are working in a regulated environment, handling patient data, or building public health infrastructure, there is a compliance floor buried in this model that matters a lot. We will get to that.

---

## Why a Maturity Model?

The question "are you using AI in your development process?" has become almost meaningless. A developer vibe-coding in ChatGPT and a team running multi-agent BMAD workflows are both "using AI." The gap between them in output quality, traceability, and risk exposure is enormous.

The model below maps five distinct levels, each representing a different relationship between human judgment and AI execution. The key insight is this: **maturity is not about which tool you use. It is about whether your process would survive losing the developer who set it up.**

---

## The Five Levels

### Level 1: Exploratory AI Development (Vibe Coding)

Ad-hoc prompting. No persistent context. Output quality depends on session luck and how well you happened to describe the problem today.

The workflow is simple: have an idea, write a prompt, judge the output, re-prompt if wrong, paste into codebase. There is no traceability, no spec, no review. The failure mode is an infinite retry loop and a growing pile of technical debt you do not fully understand.

This is where most developers start, and it is a perfectly fine place to learn. It is a dangerous place to stay.

**Tools at this level:** ChatGPT, Claude.ai, Gemini, GitHub Copilot autocomplete, Tabnine.

---

### Level 2: AI Operational Literacy (In Situ Skills)

The developer stops re-explaining the project every session. Context files, CLAUDE.md, .cursorrules, AGENTS.md, become the persistent memory the AI was missing.

This is the most important mindset shift in the entire model. At Level 1, you are a prompt writer. At Level 2, you are a context architect. You are engineering the environment the AI works in, not just the prompts you send it.

The compounding value here is real. Every time the AI does something wrong, you update the context file. Over time, the context file becomes a surprisingly accurate picture of your codebase, your conventions, and your team's preferences.

The failure mode is context drift. Files written once and never updated. Personal CLAUDE.md files that never get shared with the team. The knowledge stays siloed.

**Tools at this level:** Cursor, Windsurf, Claude Code, GitHub Copilot Chat, Zed, JetBrains AI. The AGENTS.md standard is emerging as a cross-tool convention for this layer.

---

### Level 3: Spec-Driven AI Development

Specs become the source of truth. Before any code is written, a spec delta documents what is being built and why. The AI implements against the spec. When done, the spec is archived and becomes institutional memory.

The OpenSpec workflow is the reference implementation here: Propose, Apply, Archive. A change folder is created with a proposal, design, and task list. The AI implements against those documents. When complete, the delta is merged into a living spec that any future developer or AI can read.

This is brownfield-first by design. The spec deltas are lightweight, around 250 lines, fast to write, and fast to review. You are not generating a full technical specification for the entire system. You are documenting the intent of this change.

The critical habit is the archive step. Teams that skip it never build institutional memory. They get the process overhead without the compounding benefit.

**Tools at this level:** OpenSpec, Kiro (AWS), the RPI convention (Research, Plan, Implement).

---

### Level 4: Governed AI Engineering

Spec-driven development with enforcement. A constitution defines how the AI must behave. Every phase transition requires human approval before the AI proceeds. Tests are written before implementation. Quality is not hoped for; it is gated.

SpecKit is the reference tool here. The workflow runs through five phases: specify, plan, tasks, analyze (optional), implement. A human must approve the spec before the plan is generated. The plan must be approved before tasks are created. Tasks must be approved before implementation begins.

The constitution is the governance document. It defines approved AI models, data handling rules, coding standards, and compliance requirements. It is the place where PHI exclusion rules live, where approved API endpoints are listed, and where your team's non-negotiables are codified.

A healthy gate reject rate is 10 to 30 percent. Zero percent means the gates are being rubber-stamped and the process is theater.

**Tools at this level:** SpecKit, Kiro (advanced), Augment Code, Aider, Amp.

---

### Level 5: AI-Orchestrated Delivery

A team of specialized AI agents mirrors a real agile team. An Analyst agent produces a brief. A PM agent produces a PRD. An Architect agent produces an architecture document. A Developer agent implements story by story. A QA agent independently verifies each story.

Humans set direction, review at gates, and handle escalations. The artifact chain is the source of truth. Code is the output, not the record.

BMAD is the reference tool here. It is genuinely powerful and genuinely complex. Token costs at Level 5 run five to ten times higher than single-agent workflows. Setup takes weeks, not days. The learning curve is steep. For a solo developer, the overhead almost certainly exceeds the benefit.

For a small to medium team building something where predictability and auditability matter, it is the strongest option available today.

**Tools at this level:** BMAD, Devin and Windsurf 2.0, GitHub Copilot Agent Mode, CrewAI, AutoGen, LangGraph.

---

## Comparing the Three Main Tools: OpenSpec, SpecKit, and BMAD

These three tools represent the current state of the art in spec-driven development. They are not competitors exactly. They sit at different maturity levels and solve different problems.

| Dimension | OpenSpec | SpecKit | BMAD |
|---|---|---|---|
| Core workflow | Propose, Apply, Archive | Specify, Plan, Tasks, Implement | Analyst, PM, Architect, Dev, QA |
| Workflow style | Fluid, action-based | Sequential, phase-gated | Multi-agent agile |
| Human review gates | None enforced | Approve or reject at each phase | Quality gate at every agent handoff |
| AI agent model | Single AI | Single AI | Multiple specialized agents |
| Test strategy | Not enforced | TDD enforced | QA agent independently verifies |
| Best for | Brownfield, existing codebases | Greenfield features, solo or pair | Small to large teams, enterprise |
| Spec overhead | Low (~250 lines per change) | Medium (spec + plan + tasks) | High (full artifact chain) |
| Solo developer fit | Excellent | Good | Poor |
| Speed to first output | Fast | Medium | Slow |
| Learning curve | Low | Medium | Steep |

**The practical read:** If you are working alone on an existing codebase, OpenSpec. If you are a solo developer or pair building a new feature and want enough structure to prevent AI drift, SpecKit. If you are a team that needs predictable, auditable delivery with role separation, BMAD.

---

## The Cost and Value Curve

The costs that grow with maturity are setup and onboarding, token and API spend, and process time overhead. All three increase as you move up the levels.

What also increases is output predictability and quality. The value crossover happens around Level 3 to Level 4. Below that line, you are spending mostly on rework and frustration. Above it, the investment in process starts returning more than it costs.

The most important chart is not cost versus value. It is rework and risk. Level 1 carries roughly a 90 out of 100 rework burden. Most developer time at Level 1 is spent fixing or regenerating output, not shipping. Level 4 is the first level where both rework cost and quality risk drop meaningfully.

Level 1 looks cheap. It is not.

---

## The Compliance Floor

For most developers building internal tools, this section is useful context. For anyone building in public health, healthcare, or federal government, it is non-negotiable.

**Level 4 is the minimum viable compliance level** for any system that touches patient data, federal reporting, or public health guidance. The table below summarizes why.

| Framework | L1 | L2 | L3 | L4 | L5 |
|---|---|---|---|---|---|
| HIPAA / PHI | Critical risk | High risk | Medium risk | Low risk | Minimal risk |
| NIST AI RMF | None | Informal | MAP emerging | GOVERN + MAP | Full alignment possible |
| Section 508 | None enforced | Documented intent | Spec-level intent | Gate-enforced | Agent-verified |
| FedRAMP / FISMA | Non-compliant | Awareness only | Boundary documented | Boundary enforced | Systematized |
| CDC Standards | None | Style guidance | Source-anchored | Validated at gate | Continuously validated |
| HL7 / FHIR | Non-compliant | Pattern guidance | Spec-constrained | Validated in pipeline | Agent-enforced |

The constitution at Level 4 becomes your AI governance policy document. The gate approval logs are your audit evidence. The spec artifacts are your audit trail. These are exactly what HIPAA auditors and NIST AI RMF assessors want to see.

Level 1 and Level 2 should never be used for systems that touch patient data, generate public health guidance, or submit to federal reporting systems. This is not a preference. It is a compliance reality.

---

## Moving Between Levels: A Practical Guide

### L1 to L2 (2 to 4 weeks)

**The trigger:** Your team is frustrated by inconsistent AI output. Same prompt, different results.

**What to do:** Schedule a team retrospective to surface what AI patterns are working and what keeps breaking. Assign one developer to draft the first CLAUDE.md and make it a team artifact, not a personal one. Add "update CLAUDE.md" as a standing item in sprint retrospectives.

**Ready to advance when:** Context files are stable for two or more sprints. New team members can onboard using CLAUDE.md alone.

**The skip risk:** Skipping Level 2 means the team never builds the habit of intentional context. Level 3 specs will be vague and ineffective.

---

### L2 to L3 (3 to 6 weeks)

**The trigger:** The team asks how to share AI context across people and across time. Context files feel personal and fragile.

**What to do:** Pilot OpenSpec on one low-risk feature. Run a spec writing workshop where the team writes one spec together before going solo. Add spec review to your Definition of Ready.

**Ready to advance when:** The team writes specs without being prompted. Archived deltas are the first place anyone looks when a bug appears.

**The skip risk:** The most common skip. Teams grab SpecKit before learning to write good specs. Gates at Level 4 lose value if the specs being reviewed are low quality. You cannot gate-review your way out of a bad spec.

---

### L3 to L4 (4 to 8 weeks)

**The trigger:** Specs are good but AI still drifts during implementation. The spec said one thing, the code does another.

**What to do:** Draft the team's first constitution.md, starting with five rules, not fifty. Introduce phase gates as part of your sprint workflow. Assign a rotating gatekeeper role so everyone learns to review critically.

**Ready to advance when:** Gate reject rate is between 10 and 30 percent. Constitution has not needed a new rule in four or more weeks. Implementation consistently matches spec on first delivery.

**The skip risk:** Level 4 without Level 3 discipline means the constitution is hollow and gates are theater. Teams sign off on specs they have not really read.

---

### L4 to L5 (8 to 16 weeks)

**The trigger:** Team delivery is predictable but throughput is the bottleneck. Governed but cannot parallelize.

**What to do:** Map your team's existing roles to BMAD agent personas before touching the tooling. Run a pilot on a complete but low-stakes greenfield project. Budget for two to three times higher token costs during the learning period.

**Ready to advance when:** The artifact chain completes without human intervention 70 percent or more of the time. Token cost per story point is stable and within budget.

**The skip risk:** The most dangerous skip. Multi-agent orchestration without governance discipline creates compounding errors. One agent's bad output becomes another agent's bad input. The entire chain is only as strong as its weakest artifact.

---

## Where You Are Right Now: A Self-Assessment

Five questions. Answer honestly.

1. Do you re-explain your project to AI at the start of every session?
2. Does your team have a shared context file that everyone uses?
3. Is there a spec written before any code starts?
4. Has a human ever rejected an AI-generated plan before implementation began?
5. Could a new team member understand a past change from the repo alone?

**Mostly no:** You are at Level 1 or early Level 2. Start with CLAUDE.md.

**Some yes:** You are at Level 2 or 3. The question is whether your context is personal or shared.

**Mostly yes:** You are at Level 3 or 4. The question is whether your gates are real or theater.

**All yes with evidence:** You are at Level 4 or above. The question is whether your team's throughput is the constraint that justifies Level 5.

---

## The Horizon: Level 6

Level 6 is not a tool you adopt. It is a capability that emerges from stable Level 4 and Level 5 discipline.

At Level 6, AI detects signals, plans responses from pre-approved playbooks, executes autonomously, self-validates, and produces an audit artifact. The human receives a resolution report, not an alert.

For public health contexts, the most practical near-term Level 6 patterns are continuous Section 508 compliance monitoring, automated FHIR validation on every data commit, and autonomous dependency updates. These are achievable within two to three years for teams that build good artifact discipline now.

The hardest boundary is PHI. Autonomous agents touching patient data require pre-approved, audited remediation playbooks with explicit scope limits. Open-ended agent reasoning plus PHI is not a Level 6 pattern. It is a HIPAA violation waiting to happen.

Teams building good artifact chains at Level 5 today are laying the Level 6 foundation without knowing it.

---

## The Rule That Covers All of This

> Tooling is not maturity. Maturity is measured by whether your process survives losing the person who set it up.

You can run BMAD at Level 1 if you are not doing it right. You can run OpenSpec at Level 3 with real discipline and produce better outcomes than a team self-declaring at Level 5 because they installed the framework.

The questions that locate you on this model are process questions, not tool questions. Do specs exist before code? Are gates real? Does context persist? Can a new developer understand the system from the repo alone?

Answer those honestly, and the model tells you exactly where to focus next.

---

*Research produced May 2026. Tool landscape is moving fast. Cursor reached $2B ARR, Claude Code hit 87.6% on SWE-bench Verified, and Windsurf 2.0 merged Devin Cloud into the IDE. Expect significant shifts at Level 5 and above over the next 12 to 18 months.*
