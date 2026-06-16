import { useState } from "react";

const levels = [
  { id:"l1", label:"Level 1", name:"Exploratory", tagline:"AI writes code. Human judges.", color:"#be123c" },
  { id:"l2", label:"Level 2", name:"In Situ Skills", tagline:"Developer engineers the context.", color:"#b45309" },
  { id:"l3", label:"Level 3", name:"Spec-Driven", tagline:"Specs are the source of truth.", color:"#1d4ed8" },
  { id:"l4", label:"Level 4", name:"Governed", tagline:"Gates enforce quality.", color:"#0f766e" },
  { id:"l5", label:"Level 5", name:"Orchestrated", tagline:"Agents collaborate. Artifacts are contracts.", color:"#6d28d9" },
  { id:"l6", label:"Level 6", name:"Autonomous", tagline:"AI initiates. Human governs exceptions.", color:"#0f172a" },
];

const NODE_W = 260;
const NODE_H = 58;
const CX = 340;

function cx(x=CX) { return x; }
function nodeX() { return CX - NODE_W/2; }

const Arrow = ({x1,y1,x2,y2,color="#64748b",dash=false}) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2}
    stroke={color} strokeWidth={1.5}
    strokeDasharray={dash?"6 3":undefined}
    markerEnd="url(#arr)"/>
);

const PathEl = ({d,color="#64748b",dash=false}) => (
  <path d={d} fill="none" stroke={color} strokeWidth={1.5}
    strokeDasharray={dash?"6 3":undefined}
    markerEnd="url(#arr)"/>
);

const Box = ({x,y,w=NODE_W,h=NODE_H,fill,stroke,rx=10,children}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth={1}/>
    {children}
  </g>
);

const Label = ({x,y,text,size=14,weight=600,fill="#1e293b",anchor="middle"}: { x: number; y: number; text: string; size?: number; weight?: number; fill?: string; anchor?: "inherit" | "start" | "middle" | "end" }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={fill} fontFamily="sans-serif">{text}</text>
);

const Diamond = ({cx,cy,hw=80,hh=36,fill,stroke}) => (
  <polygon points={`${cx},${cy-hh} ${cx+hw},${cy} ${cx},${cy+hh} ${cx-hw},${cy}`}
    fill={fill} stroke={stroke} strokeWidth={1}/>
);

const colors = {
  human:  { fill:"#fff1f2", stroke:"#be123c", text:"#881337" },
  ai:     { fill:"#f0fdf4", stroke:"#15803d", text:"#14532d" },
  agent:  { fill:"#f5f3ff", stroke:"#7c3aed", text:"#4c1d95" },
  system: { fill:"#eff6ff", stroke:"#1d4ed8", text:"#1e3a8a" },
  gate:   { fill:"#fef3c7", stroke:"#d97706", text:"#78350f" },
  out:    { fill:"#f0fdfa", stroke:"#0f766e", text:"#134e4a" },
  gray:   { fill:"#f8fafc", stroke:"#94a3b8", text:"#334155" },
};

const Defs = () => (
  <defs>
    <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </marker>
  </defs>
);

const Legend = ({y, items}) => (
  <g>
    {items.map((item,i) => {
      const xOff = 40 + i*130;
      return (
        <g key={i}>
          <rect x={xOff} y={y} width={14} height={14} rx={3} fill={item.fill} stroke={item.stroke} strokeWidth={1}/>
          <text x={xOff+20} y={y+11} fontSize={12} fill="#475569" fontFamily="sans-serif">{item.label}</text>
        </g>
      );
    })}
  </g>
);

function L1() {
  const rows = [20, 100, 180, 280, 370];
  const legY = 460;
  return (
    <svg width="100%" viewBox={`0 0 680 ${legY+30}`} role="img">
      <title>Level 1 — Exploratory workflow</title>
      <Defs/>
      {/* nodes */}
      <Box x={nodeX()} y={rows[0]} fill={colors.human.fill} stroke={colors.human.stroke}>
        <Label x={CX} y={rows[0]+22} text="Have an idea" fill={colors.human.text} weight={700}/>
        <Label x={CX} y={rows[0]+42} text="No spec, no context" size={12} weight={400} fill={colors.human.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[0]+NODE_H} x2={CX} y2={rows[1]}/>

      <Box x={nodeX()} y={rows[1]} fill={colors.human.fill} stroke={colors.human.stroke}>
        <Label x={CX} y={rows[1]+22} text="Write a prompt" fill={colors.human.text} weight={700}/>
        <Label x={CX} y={rows[1]+42} text="Natural language, session only" size={12} weight={400} fill={colors.human.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[1]+NODE_H} x2={CX} y2={rows[2]}/>

      <Box x={nodeX()} y={rows[2]} fill={colors.ai.fill} stroke={colors.ai.stroke}>
        <Label x={CX} y={rows[2]+22} text="AI generates code" fill={colors.ai.text} weight={700}/>
        <Label x={CX} y={rows[2]+42} text="No project context" size={12} weight={400} fill={colors.ai.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[2]+NODE_H} x2={CX} y2={rows[3]-36}/>

      {/* diamond */}
      <Diamond cx={CX} cy={rows[3]} hw={90} hh={40} fill={colors.gate.fill} stroke={colors.gate.stroke}/>
      <Label x={CX} y={rows[3]-6} text="Good enough?" fill={colors.gate.text} weight={700}/>
      <Label x={CX} y={rows[3]+14} text="human judges output" size={12} weight={400} fill={colors.gate.text}/>

      {/* yes down */}
      <Arrow x1={CX} y1={rows[3]+40} x2={CX} y2={rows[4]}/>
      <Label x={CX+10} y={rows[3]+62} text="yes" size={12} fill="#15803d" weight={600} anchor="start"/>

      <Box x={nodeX()} y={rows[4]} fill={colors.gray.fill} stroke={colors.gray.stroke}>
        <Label x={CX} y={rows[4]+22} text="Paste into codebase" fill={colors.gray.text} weight={700}/>
        <Label x={CX} y={rows[4]+42} text="No traceability, no review" size={12} weight={400} fill={colors.gray.text}/>
      </Box>

      {/* no loop right */}
      <PathEl d={`M${CX+130} ${rows[3]} L590 ${rows[3]} L590 ${rows[1]+NODE_H/2} L${CX+130} ${rows[1]+NODE_H/2}`} color="#dc2626" dash/>
      <Label x={600} y={rows[2]+10} text="no —" size={12} fill="#dc2626" weight={600} anchor="start"/>
      <Label x={600} y={rows[2]+26} text="re-prompt" size={12} fill="#dc2626" weight={600} anchor="start"/>

      <Legend y={legY} items={[
        {fill:colors.human.fill, stroke:colors.human.stroke, label:"Human"},
        {fill:colors.ai.fill, stroke:colors.ai.stroke, label:"AI"},
        {fill:colors.gate.fill, stroke:colors.gate.stroke, label:"Decision"},
        {fill:colors.gray.fill, stroke:colors.gray.stroke, label:"Output"},
      ]}/>
    </svg>
  );
}

function L2() {
  const rows = [20,110,200,290,400,480];
  const legY = 510;
  return (
    <svg width="100%" viewBox={`0 0 680 ${legY+30}`} role="img">
      <title>Level 2 — In Situ Skills workflow</title>
      <Defs/>
      <Box x={nodeX()} y={rows[0]} fill={colors.human.fill} stroke={colors.human.stroke}>
        <Label x={CX} y={rows[0]+22} text="Build context files" fill={colors.human.text} weight={700}/>
        <Label x={CX} y={rows[0]+42} text="CLAUDE.md · .cursorrules · AGENTS.md" size={12} weight={400} fill={colors.human.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[0]+NODE_H} x2={CX} y2={rows[1]}/>

      <Box x={nodeX()} y={rows[1]} fill={colors.human.fill} stroke={colors.human.stroke}>
        <Label x={CX} y={rows[1]+22} text="Define task intent" fill={colors.human.text} weight={700}/>
        <Label x={CX} y={rows[1]+42} text="Reference existing patterns" size={12} weight={400} fill={colors.human.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[1]+NODE_H} x2={CX} y2={rows[2]}/>

      <Box x={nodeX()} y={rows[2]} fill={colors.system.fill} stroke={colors.system.stroke}>
        <Label x={CX} y={rows[2]+22} text="Context injected automatically" fill={colors.system.text} weight={700}/>
        <Label x={CX} y={rows[2]+42} text="IDE loads files into AI window" size={12} weight={400} fill={colors.system.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[2]+NODE_H} x2={CX} y2={rows[3]}/>

      <Box x={nodeX()} y={rows[3]} fill={colors.ai.fill} stroke={colors.ai.stroke}>
        <Label x={CX} y={rows[3]+22} text="AI generates code" fill={colors.ai.text} weight={700}/>
        <Label x={CX} y={rows[3]+42} text="Shaped by context files" size={12} weight={400} fill={colors.ai.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[3]+NODE_H} x2={CX} y2={rows[4]-36}/>

      <Diamond cx={CX} cy={rows[4]} hw={90} hh={40} fill={colors.gate.fill} stroke={colors.gate.stroke}/>
      <Label x={CX} y={rows[4]-6} text="Correct output?" fill={colors.gate.text} weight={700}/>
      <Label x={CX} y={rows[4]+14} text="human reviews" size={12} weight={400} fill={colors.gate.text}/>

      {/* yes → commit left */}
      <PathEl d={`M${CX-90} ${rows[4]} L80 ${rows[4]}`} color="#15803d"/>
      <Label x={CX-90} y={rows[4]-12} text="yes" size={12} fill="#15803d" weight={600}/>
      <Box x={20} y={rows[4]-NODE_H/2} w={100} h={NODE_H} fill={colors.out.fill} stroke={colors.out.stroke}>
        <Label x={70} y={rows[4]-4} text="Commit" fill={colors.out.text} weight={700}/>
      </Box>

      {/* no → update context right */}
      <PathEl d={`M${CX+90} ${rows[4]} L570 ${rows[4]}`} color="#dc2626"/>
      <Label x={CX+100} y={rows[4]-12} text="no" size={12} fill="#dc2626" weight={600}/>
      <Box x={570} y={rows[4]-NODE_H/2} w={100} h={NODE_H} fill={colors.human.fill} stroke={colors.human.stroke}>
        <Label x={620} y={rows[4]-8} text="Update" fill={colors.human.text} weight={700}/>
        <Label x={620} y={rows[4]+10} text="context" size={12} fill={colors.human.text}/>
      </Box>

      {/* context loop back to top */}
      <PathEl d={`M620 ${rows[4]-NODE_H/2} L620 ${rows[0]+NODE_H/2} L${CX+130} ${rows[0]+NODE_H/2}`} color="#b45309" dash/>
      <Label x={632} y={rows[2]+10} text="context" size={12} fill="#b45309" weight={600} anchor="start"/>
      <Label x={632} y={rows[2]+26} text="improves" size={12} fill="#b45309" weight={600} anchor="start"/>

      <Legend y={legY} items={[
        {fill:colors.human.fill, stroke:colors.human.stroke, label:"Human"},
        {fill:colors.ai.fill, stroke:colors.ai.stroke, label:"AI"},
        {fill:colors.system.fill, stroke:colors.system.stroke, label:"System"},
        {fill:colors.gate.fill, stroke:colors.gate.stroke, label:"Decision"},
      ]}/>
    </svg>
  );
}

function L3() {
  const rows = [20,110,200,290,400,510];
  const legY = 590;
  return (
    <svg width="100%" viewBox={`0 0 680 ${legY+30}`} role="img">
      <title>Level 3 — Spec-Driven workflow</title>
      <Defs/>
      <Box x={nodeX()} y={rows[0]} fill={colors.human.fill} stroke={colors.human.stroke}>
        <Label x={CX} y={rows[0]+22} text="Write spec delta" fill={colors.human.text} weight={700}/>
        <Label x={CX} y={rows[0]+42} text="Proposal · design · tasks" size={12} weight={400} fill={colors.human.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[0]+NODE_H} x2={CX} y2={rows[1]}/>

      <Box x={nodeX()} y={rows[1]} fill={colors.human.fill} stroke={colors.human.stroke}>
        <Label x={CX} y={rows[1]+22} text="Align on intent" fill={colors.human.text} weight={700}/>
        <Label x={CX} y={rows[1]+42} text="Scope clear? Boundaries set?" size={12} weight={400} fill={colors.human.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[1]+NODE_H} x2={CX} y2={rows[2]}/>

      <Box x={nodeX()} y={rows[2]} fill={colors.ai.fill} stroke={colors.ai.stroke}>
        <Label x={CX} y={rows[2]+22} text="AI implements against spec" fill={colors.ai.text} weight={700}/>
        <Label x={CX} y={rows[2]+42} text="Spec bounds the scope" size={12} weight={400} fill={colors.ai.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[2]+NODE_H} x2={CX} y2={rows[3]}/>

      <Box x={nodeX()} y={rows[3]} fill={colors.human.fill} stroke={colors.human.stroke}>
        <Label x={CX} y={rows[3]+22} text="Verify against spec" fill={colors.human.text} weight={700}/>
        <Label x={CX} y={rows[3]+42} text="Does code match spec intent?" size={12} weight={400} fill={colors.human.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[3]+NODE_H} x2={CX} y2={rows[4]-36}/>

      <Diamond cx={CX} cy={rows[4]} hw={90} hh={40} fill={colors.gate.fill} stroke={colors.gate.stroke}/>
      <Label x={CX} y={rows[4]-6} text="Matches spec?" fill={colors.gate.text} weight={700}/>

      {/* yes → archive */}
      <Arrow x1={CX} y1={rows[4]+40} x2={CX} y2={rows[5]}/>
      <Label x={CX+10} y={rows[4]+60} text="yes" size={12} fill="#15803d" weight={600} anchor="start"/>
      <Box x={nodeX()} y={rows[5]} fill={colors.out.fill} stroke={colors.out.stroke}>
        <Label x={CX} y={rows[5]+22} text="Archive the change" fill={colors.out.text} weight={700}/>
        <Label x={CX} y={rows[5]+42} text="Merged into living spec → institutional memory" size={12} weight={400} fill={colors.out.text}/>
      </Box>

      {/* no → revise spec loop right */}
      <PathEl d={`M${CX+90} ${rows[4]} L590 ${rows[4]} L590 ${rows[0]+NODE_H/2} L${CX+130} ${rows[0]+NODE_H/2}`} color="#dc2626" dash/>
      <Label x={600} y={rows[2]+10} text="no —" size={12} fill="#dc2626" weight={600} anchor="start"/>
      <Label x={600} y={rows[2]+26} text="revise spec" size={12} fill="#dc2626" weight={600} anchor="start"/>

      <Legend y={legY} items={[
        {fill:colors.human.fill, stroke:colors.human.stroke, label:"Human"},
        {fill:colors.ai.fill, stroke:colors.ai.stroke, label:"AI"},
        {fill:colors.gate.fill, stroke:colors.gate.stroke, label:"Decision"},
        {fill:colors.out.fill, stroke:colors.out.stroke, label:"Output"},
      ]}/>
    </svg>
  );
}

function L4() {
  const rows = [20,110,220,330,440,550,660];
  const legY = 750;
  const GY = [255, 445, 635];
  return (
    <svg width="100%" viewBox={`0 0 680 ${legY+30}`} role="img">
      <title>Level 4 — Governed workflow</title>
      <Defs/>
      <Box x={nodeX()} y={rows[0]} fill={colors.human.fill} stroke={colors.human.stroke}>
        <Label x={CX} y={rows[0]+22} text="Define constitution" fill={colors.human.text} weight={700}/>
        <Label x={CX} y={rows[0]+42} text="AI policy · data rules · compliance" size={12} weight={400} fill={colors.human.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[0]+NODE_H} x2={CX} y2={rows[1]}/>

      <Box x={nodeX()} y={rows[1]} fill={colors.ai.fill} stroke={colors.ai.stroke}>
        <Label x={CX} y={rows[1]+22} text="AI generates spec" fill={colors.ai.text} weight={700}/>
        <Label x={CX} y={rows[1]+42} text="Shaped by constitution" size={12} weight={400} fill={colors.ai.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[1]+NODE_H} x2={CX} y2={rows[2]-36}/>

      {/* Gate 1 */}
      <Diamond cx={CX} cy={rows[2]} hw={90} hh={40} fill={colors.gate.fill} stroke={colors.gate.stroke}/>
      <Label x={CX} y={rows[2]-8} text="Gate 1" fill={colors.gate.text} weight={700}/>
      <Label x={CX} y={rows[2]+12} text="Spec review" size={12} fill={colors.gate.text}/>
      <PathEl d={`M${CX+90} ${rows[2]} L590 ${rows[2]} L590 ${rows[1]+NODE_H/2} L${CX+130} ${rows[1]+NODE_H/2}`} color="#dc2626" dash/>
      <Label x={600} y={rows[1]+NODE_H/2+4} text="reject" size={12} fill="#dc2626" weight={600} anchor="start"/>
      <Arrow x1={CX} y1={rows[2]+40} x2={CX} y2={rows[3]}/>
      <Label x={CX+10} y={rows[2]+62} text="approve" size={12} fill="#15803d" weight={600} anchor="start"/>

      <Box x={nodeX()} y={rows[3]} fill={colors.ai.fill} stroke={colors.ai.stroke}>
        <Label x={CX} y={rows[3]+22} text="AI generates plan" fill={colors.ai.text} weight={700}/>
        <Label x={CX} y={rows[3]+42} text="Architecture · tech decisions" size={12} weight={400} fill={colors.ai.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[3]+NODE_H} x2={CX} y2={rows[4]-36}/>

      {/* Gate 2 */}
      <Diamond cx={CX} cy={rows[4]} hw={90} hh={40} fill={colors.gate.fill} stroke={colors.gate.stroke}/>
      <Label x={CX} y={rows[4]-8} text="Gate 2" fill={colors.gate.text} weight={700}/>
      <Label x={CX} y={rows[4]+12} text="Plan review" size={12} fill={colors.gate.text}/>
      <PathEl d={`M${CX-90} ${rows[4]} L90 ${rows[4]} L90 ${rows[3]+NODE_H/2} L${CX-130} ${rows[3]+NODE_H/2}`} color="#dc2626" dash/>
      <Label x={30} y={rows[3]+NODE_H/2+4} text="reject" size={12} fill="#dc2626" weight={600} anchor="start"/>
      <Arrow x1={CX} y1={rows[4]+40} x2={CX} y2={rows[5]}/>
      <Label x={CX+10} y={rows[4]+62} text="approve" size={12} fill="#15803d" weight={600} anchor="start"/>

      <Box x={nodeX()} y={rows[5]} fill={colors.ai.fill} stroke={colors.ai.stroke}>
        <Label x={CX} y={rows[5]+22} text="AI implements (TDD)" fill={colors.ai.text} weight={700}/>
        <Label x={CX} y={rows[5]+42} text="Tests before code · task by task" size={12} weight={400} fill={colors.ai.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[5]+NODE_H} x2={CX} y2={rows[6]-36}/>

      {/* Gate 3 */}
      <Diamond cx={CX} cy={rows[6]} hw={90} hh={40} fill={colors.gate.fill} stroke={colors.gate.stroke}/>
      <Label x={CX} y={rows[6]-8} text="Gate 3" fill={colors.gate.text} weight={700}/>
      <Label x={CX} y={rows[6]+12} text="Output review" size={12} fill={colors.gate.text}/>
      <PathEl d={`M${CX+90} ${rows[6]} L590 ${rows[6]} L590 ${rows[5]+NODE_H/2} L${CX+130} ${rows[5]+NODE_H/2}`} color="#dc2626" dash/>
      <Label x={600} y={rows[5]+NODE_H/2+4} text="reject" size={12} fill="#dc2626" weight={600} anchor="start"/>

      <Legend y={legY} items={[
        {fill:colors.human.fill, stroke:colors.human.stroke, label:"Human"},
        {fill:colors.ai.fill, stroke:colors.ai.stroke, label:"AI"},
        {fill:colors.gate.fill, stroke:colors.gate.stroke, label:"Gate"},
      ]}/>
    </svg>
  );
}

function L5() {
  const rows = [20,110,220,330,440,550,660];
  const legY = 960;
  return (
          <svg width="100%" viewBox={`0 0 680 ${legY+30}`} role="img">
      <title>Level 5 — Orchestrated workflow</title>
      <Defs/>
      <Box x={nodeX()} y={rows[0]} fill={colors.human.fill} stroke={colors.human.stroke}>
        <Label x={CX} y={rows[0]+22} text="Human sets direction" fill={colors.human.text} weight={700}/>
        <Label x={CX} y={rows[0]+42} text="Goal · constraints · compliance" size={12} weight={400} fill={colors.human.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[0]+NODE_H} x2={CX} y2={rows[1]}/>

      <Box x={nodeX()} y={rows[1]} fill={colors.agent.fill} stroke={colors.agent.stroke}>
        <Label x={CX} y={rows[1]+22} text="Analyst agent → brief.md" fill={colors.agent.text} weight={700}/>
        <Label x={CX} y={rows[1]+42} text="Requirements · scope · problem def" size={12} weight={400} fill={colors.agent.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[1]+NODE_H} x2={CX} y2={rows[2]-44}/>

      <Diamond cx={CX} cy={rows[2]} hw={90} hh={40} fill={colors.gate.fill} stroke={colors.gate.stroke}/>
      <Label x={CX} y={rows[2]-8} text="Gate · brief review" fill={colors.gate.text} weight={700}/>
      <PathEl d={`M${CX+90} ${rows[2]} L590 ${rows[2]} L590 ${rows[1]+NODE_H/2} L${CX+130} ${rows[1]+NODE_H/2}`} color="#dc2626" dash/>
      <Label x={600} y={rows[1]+NODE_H/2+4} text="revise" size={12} fill="#dc2626" weight={600} anchor="start"/>
      <Arrow x1={CX} y1={rows[2]+40} x2={CX} y2={rows[3]}/>
      <Label x={CX+10} y={rows[2]+62} text="approve" size={12} fill="#15803d" weight={600} anchor="start"/>

      <Box x={nodeX()} y={rows[3]} fill={colors.agent.fill} stroke={colors.agent.stroke}>
        <Label x={CX} y={rows[3]+22} text="PM agent → prd.md" fill={colors.agent.text} weight={700}/>
        <Label x={CX} y={rows[3]+42} text="Epics · stories · acceptance criteria" size={12} weight={400} fill={colors.agent.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[3]+NODE_H} x2={CX} y2={rows[4]-44}/>

      <Diamond cx={CX} cy={rows[4]} hw={90} hh={40} fill={colors.gate.fill} stroke={colors.gate.stroke}/>
      <Label x={CX} y={rows[4]-8} text="Gate · PRD review" fill={colors.gate.text} weight={700}/>
      <PathEl d={`M${CX-90} ${rows[4]} L90 ${rows[4]} L90 ${rows[3]+NODE_H/2} L${CX-130} ${rows[3]+NODE_H/2}`} color="#dc2626" dash/>
      <Label x={30} y={rows[3]+NODE_H/2+4} text="revise" size={12} fill="#dc2626" weight={600} anchor="start"/>
      <Arrow x1={CX} y1={rows[4]+40} x2={CX} y2={rows[5]}/>
      <Label x={CX+10} y={rows[4]+62} text="approve" size={12} fill="#15803d" weight={600} anchor="start"/>

      <Box x={nodeX()} y={rows[5]} fill={colors.agent.fill} stroke={colors.agent.stroke}>
        <Label x={CX} y={rows[5]+22} text="Architect agent → architecture.md" fill={colors.agent.text} weight={700}/>
        <Label x={CX} y={rows[5]+42} text="System design · security · data flows" size={12} weight={400} fill={colors.agent.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[5]+NODE_H} x2={CX} y2={rows[6]-44}/>

      <Diamond cx={CX} cy={rows[6]} hw={90} hh={40} fill={colors.gate.fill} stroke={colors.gate.stroke}/>
      <Label x={CX} y={rows[6]-8} text="Gate · architecture review" fill={colors.gate.text} weight={700}/>
      <PathEl d={`M${CX+90} ${rows[6]} L590 ${rows[6]} L590 ${rows[5]+NODE_H/2} L${CX+130} ${rows[5]+NODE_H/2}`} color="#dc2626" dash/>
      <Label x={600} y={rows[5]+NODE_H/2+4} text="revise" size={12} fill="#dc2626" weight={600} anchor="start"/>

      <Arrow x1={CX} y1={rows[6]+40} x2={CX} y2={rows[6]+80}/>
      <Label x={CX+10} y={rows[6]+60} text="approve" size={12} fill="#15803d" weight={600} anchor="start"/>

      <line x1={CX} y1={rows[6]+80} x2={170} y2={rows[6]+80} stroke="#64748b" strokeWidth={1.5}/>
      <line x1={CX} y1={rows[6]+80} x2={510} y2={rows[6]+80} stroke="#64748b" strokeWidth={1.5}/>
      <Arrow x1={170} y1={rows[6]+80} x2={170} y2={rows[6]+110}/>
      <Arrow x1={510} y1={rows[6]+80} x2={510} y2={rows[6]+110}/>

      <Box x={40} y={rows[6]+110} w={260} h={NODE_H} fill={colors.agent.fill} stroke={colors.agent.stroke}>
        <Label x={170} y={rows[6]+132} text="Developer agent" fill={colors.agent.text} weight={700}/>
        <Label x={170} y={rows[6]+152} text="Story by story · self-validates" size={12} fill={colors.agent.text}/>
      </Box>
      <Box x={380} y={rows[6]+110} w={260} h={NODE_H} fill={colors.ai.fill} stroke={colors.ai.stroke}>
        <Label x={510} y={rows[6]+132} text="QA agent" fill={colors.ai.text} weight={700}/>
        <Label x={510} y={rows[6]+152} text="Independent verify · 508 · FHIR" size={12} fill={colors.ai.text}/>
      </Box>

      <line x1={170} y1={rows[6]+168} x2={170} y2={rows[6]+200} stroke="#64748b" strokeWidth={1.5}/>
      <line x1={510} y1={rows[6]+168} x2={510} y2={rows[6]+200} stroke="#64748b" strokeWidth={1.5}/>
      <line x1={170} y1={rows[6]+200} x2={510} y2={rows[6]+200} stroke="#64748b" strokeWidth={1.5}/>
      <Arrow x1={CX} y1={rows[6]+200} x2={CX} y2={rows[6]+230}/>

      <Box x={nodeX()} y={rows[6]+230} fill={colors.gate.fill} stroke={colors.gate.stroke}>
        <Label x={CX} y={rows[6]+252} text="Gate · release review" fill={colors.gate.text} weight={700}/>
        <Label x={CX} y={rows[6]+272} text="Human approves or escalates" size={12} fill={colors.gate.text}/>
      </Box>

      <Legend y={legY} items={[
        {fill:colors.human.fill, stroke:colors.human.stroke, label:"Human"},
        {fill:colors.agent.fill, stroke:colors.agent.stroke, label:"AI agent"},
        {fill:colors.ai.fill, stroke:colors.ai.stroke, label:"QA agent"},
        {fill:colors.gate.fill, stroke:colors.gate.stroke, label:"Gate"},
      ]}/>
    </svg>
  );
}

function L6() {
  const rows = [20,110,200,310,420,510,600];
  const legY = rows[6]+NODE_H+30+NODE_H+40;
  return (
    <svg width="100%" viewBox={`0 0 680 ${legY+30}`} role="img">
      <title>Level 6 — Autonomous workflow</title>
      <Defs/>
      {/* Policy — offset left */}
      <Box x={20} y={rows[0]} w={240} h={NODE_H} fill={colors.human.fill} stroke={colors.human.stroke}>
        <Label x={140} y={rows[0]+22} text="Human defines policy" fill={colors.human.text} weight={700}/>
        <Label x={140} y={rows[0]+42} text="Playbooks · boundaries" size={12} fill={colors.human.text}/>
      </Box>
      <PathEl d={`M260 ${rows[0]+NODE_H/2} L340 ${rows[0]+NODE_H/2} L340 ${rows[1]}`} color="#94a3b8" dash/>
      <Label x={305} y={rows[0]+NODE_H/2-8} text="governs" size={12} fill="#64748b"/>

      <Box x={nodeX()} y={rows[1]} fill={colors.ai.fill} stroke={colors.ai.stroke}>
        <Label x={CX} y={rows[1]+22} text="AI detects signal" fill={colors.ai.text} weight={700}/>
        <Label x={CX} y={rows[1]+42} text="Monitoring · drift · failure · compliance gap" size={12} fill={colors.ai.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[1]+NODE_H} x2={CX} y2={rows[2]}/>

      <Box x={nodeX()} y={rows[2]} fill={colors.ai.fill} stroke={colors.ai.stroke}>
        <Label x={CX} y={rows[2]+22} text="AI assesses vs policy" fill={colors.ai.text} weight={700}/>
        <Label x={CX} y={rows[2]+42} text="In scope? Confidence? PHI boundary?" size={12} fill={colors.ai.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[2]+NODE_H} x2={CX} y2={rows[3]-36}/>

      <Diamond cx={CX} cy={rows[3]} hw={100} hh={44} fill={colors.gate.fill} stroke={colors.gate.stroke}/>
      <Label x={CX} y={rows[3]-10} text="Within policy?" fill={colors.gate.text} weight={700}/>
      <Label x={CX} y={rows[3]+12} text="high confidence?" size={12} fill={colors.gate.text}/>

      {/* no → human escalation left */}
      <PathEl d={`M${CX-100} ${rows[3]} L80 ${rows[3]}`} color="#dc2626"/>
      <Label x={CX-110} y={rows[3]-14} text="no — escalate" size={12} fill="#dc2626" weight={600} anchor="end"/>
      <Box x={20} y={rows[3]-NODE_H/2} w={120} h={NODE_H} fill={colors.human.fill} stroke={colors.human.stroke}>
        <Label x={80} y={rows[3]-6} text="Human" fill={colors.human.text} weight={700}/>
        <Label x={80} y={rows[3]+12} text="review" size={12} fill={colors.human.text}/>
      </Box>
      <PathEl d={`M80 ${rows[3]+NODE_H/2} L80 ${rows[4]+NODE_H/2} L${CX-130} ${rows[4]+NODE_H/2}`} color="#b45309" dash/>
      <Label x={44} y={rows[4]+NODE_H/2-10} text="approved" size={12} fill="#b45309" anchor="start"/>

      {/* yes down */}
      <Arrow x1={CX} y1={rows[3]+44} x2={CX} y2={rows[4]}/>
      <Label x={CX+10} y={rows[3]+66} text="yes — proceed" size={12} fill="#15803d" weight={600} anchor="start"/>

      <Box x={nodeX()} y={rows[4]} fill={colors.ai.fill} stroke={colors.ai.stroke}>
        <Label x={CX} y={rows[4]+22} text="AI plans from playbook" fill={colors.ai.text} weight={700}/>
        <Label x={CX} y={rows[4]+42} text="Pre-approved scope · artifact created" size={12} fill={colors.ai.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[4]+NODE_H} x2={CX} y2={rows[5]}/>

      <Box x={nodeX()} y={rows[5]} fill={colors.ai.fill} stroke={colors.ai.stroke}>
        <Label x={CX} y={rows[5]+22} text="AI executes autonomously" fill={colors.ai.text} weight={700}/>
        <Label x={CX} y={rows[5]+42} text="Every action timestamped and logged" size={12} fill={colors.ai.text}/>
      </Box>
      <Arrow x1={CX} y1={rows[5]+NODE_H} x2={CX} y2={rows[6]}/>

      <Box x={nodeX()} y={rows[6]} fill={colors.ai.fill} stroke={colors.ai.stroke}>
        <Label x={CX} y={rows[6]+22} text="AI self-validates" fill={colors.ai.text} weight={700}/>
        <Label x={CX} y={rows[6]+42} text="Compliance checks · fail → escalate" size={12} fill={colors.ai.text}/>
      </Box>

      {/* validation fail loop right */}
      <PathEl d={`M${CX+130} ${rows[6]+NODE_H/2} L600 ${rows[6]+NODE_H/2} L600 ${rows[3]} L${CX+100} ${rows[3]}`} color="#dc2626" dash/>
      <Label x={610} y={rows[5]+10} text="fail →" size={12} fill="#dc2626" weight={600} anchor="start"/>
      <Label x={610} y={rows[5]+26} text="escalate" size={12} fill="#dc2626" weight={600} anchor="start"/>

      {/* output */}
      <Arrow x1={CX} y1={rows[6]+NODE_H} x2={CX} y2={rows[6]+NODE_H+30}/>
      <Box x={nodeX()} y={rows[6]+NODE_H+30} fill={colors.out.fill} stroke={colors.out.stroke}>
        <Label x={CX} y={rows[6]+NODE_H+52} text="Resolution artifact → audit log" fill={colors.out.text} weight={700}/>
        <Label x={CX} y={rows[6]+NODE_H+72} text="Human receives report, not an alert" size={12} fill={colors.out.text}/>
      </Box>

      <Legend y={legY} items={[
        {fill:colors.human.fill, stroke:colors.human.stroke, label:"Human"},
        {fill:colors.ai.fill, stroke:colors.ai.stroke, label:"AI / autonomous"},
        {fill:colors.gate.fill, stroke:colors.gate.stroke, label:"Decision"},
        {fill:colors.out.fill, stroke:colors.out.stroke, label:"Output"},
      ]}/>
    </svg>
  );
}

const diagrams = { l1:<L1/>, l2:<L2/>, l3:<L3/>, l4:<L4/>, l5:<L5/>, l6:<L6/> };

export default function App() {
  const [active, setActive] = useState("l1");
  const level = levels.find(l => l.id === active);

  return (
    <div style={{ fontFamily:"sans-serif", maxWidth:900, margin:"0 auto", padding:16 }}>
      <h2 style={{ fontSize:18, fontWeight:500, color:"var(--color-text-primary)", marginBottom:4 }}>
        Maturity level flow diagrams
      </h2>
      <p style={{ fontSize:13, color:"var(--color-text-secondary)", marginBottom:16 }}>
        Tool-agnostic. Click a level to switch. Each step shows who acts and what changes.
      </p>

      <div style={{ display:"flex", gap:6, marginBottom:16, flexWrap:"wrap" }}>
        {levels.map(l => (
          <button key={l.id} onClick={() => setActive(l.id)} style={{
            padding:"6px 14px", borderRadius:6, border:"none", cursor:"pointer",
            fontWeight:500, fontSize:12,
            background: active===l.id ? l.color : "var(--color-background-secondary)",
            color: active===l.id ? "#fff" : "var(--color-text-secondary)",
            transition:"all 0.15s",
          }}>{l.label}</button>
        ))}
      </div>

      <div style={{
        borderLeft:`4px solid ${level.color}`,
        background:"var(--color-background-secondary)",
        borderRadius:"0 8px 8px 0",
        padding:"10px 16px",
        marginBottom:20,
        fontSize:13,
        color:"var(--color-text-secondary)",
      }}>
        <strong style={{ color:level.color }}>{level.name}</strong>
        <span style={{ marginLeft:10, fontStyle:"italic" }}>"{level.tagline}"</span>
      </div>

      {diagrams[active]}
    </div>
  );
}
