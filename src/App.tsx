import { Link, Navigate, Route, Routes } from "react-router-dom";
import type { ReactElement } from "react";
import ChangeManagement from "../change_management";
import CostCurve from "../cost_curve";
import GovernanceCompliance from "../governance_compliance";
import Level6 from "../level6";
import MaturityComparison from "../maturity_comparison";
import MaturityFlowDiagrams from "../maturity_flow_diagrams";
import MaturityWorkflows from "../maturity_workflows";
import ToolsComparison from "../tools_comparison";
import ToolsLandscape from "../tools_landscape";

type Page = {
  path: string;
  title: string;
  description: string;
  element: ReactElement;
};

const pages: Page[] = [
  {
    path: "/change-management",
    title: "Change Management",
    description: "Team transition roadmap and playbook across maturity levels.",
    element: <ChangeManagement />,
  },
  {
    path: "/cost-curve",
    title: "Cost Curve",
    description: "Relative cost, value, and risk curves by maturity stage.",
    element: <CostCurve />,
  },
  {
    path: "/governance-compliance",
    title: "Governance and Compliance",
    description: "Risk and control mapping for HIPAA, NIST, 508, and more.",
    element: <GovernanceCompliance />,
  },
  {
    path: "/level-6",
    title: "Level 6 Horizon",
    description: "Forward-looking autonomous system characteristics and timeline.",
    element: <Level6 />,
  },
  {
    path: "/maturity-comparison",
    title: "Maturity Comparison",
    description: "Detailed comparison table across levels 1 through 5.",
    element: <MaturityComparison />,
  },
  {
    path: "/maturity-flow-diagrams",
    title: "Maturity Flow Diagrams",
    description: "SVG-style process diagrams from level 1 through level 6.",
    element: <MaturityFlowDiagrams />,
  },
  {
    path: "/maturity-workflows",
    title: "Maturity Workflows",
    description: "Step-by-step workflow, dynamics, and anti-patterns by level.",
    element: <MaturityWorkflows />,
  },
  {
    path: "/tools-comparison",
    title: "Tools Comparison",
    description: "OpenSpec, SpecKit, and BMAD comparison matrix.",
    element: <ToolsComparison />,
  },
  {
    path: "/tools-landscape",
    title: "Tools Landscape",
    description: "Tool mapping by maturity level and tags.",
    element: <ToolsLandscape />,
  },
];

const svgPages = [
  {
    path: "svg/maturity_model.html",
    title: "Maturity Model SVG",
    description: "Standalone HTML wrapper for maturity_model.svg",
  },
  {
    path: "svg/openspec_workflow.html",
    title: "OpenSpec Workflow SVG",
    description: "Standalone HTML wrapper for openspec_workflow.svg",
  },
  {
    path: "svg/speckit_workflow.html",
    title: "SpecKit Workflow SVG",
    description: "Standalone HTML wrapper for speckit_workflow.svg",
  },
  {
    path: "svg/bmad_workflow.html",
    title: "BMAD Workflow SVG",
    description: "Standalone HTML wrapper for bmad_workflow.svg",
  },
];

function Home() {
  return (
    <main className="home">
      <h1>SDD Maturity Model Web App</h1>
      <p className="intro">
        This index page links every existing TSX visualization and each wrapped SVG page.
        PNG files are intentionally excluded.
      </p>

      <section>
        <h2>React Pages</h2>
        <div className="grid">
          {pages.map((page) => (
            <article key={page.path} className="card">
              <h3>
                <Link to={page.path}>{page.title}</Link>
              </h3>
              <p>{page.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Standalone SVG HTML Pages</h2>
        <div className="grid">
          {svgPages.map((page) => (
            <article key={page.path} className="card">
              <h3>
                <a href={page.path} target="_blank" rel="noreferrer">
                  {page.title}
                </a>
              </h3>
              <p>{page.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function PageFrame({ children }: { children: ReactElement }) {
  return (
    <div>
      <header className="topbar">
        <Link to="/">Back to Index</Link>
      </header>
      <div>{children}</div>
    </div>
  );
}

function NotFound() {
  return (
    <main className="home">
      <h1>Page Not Found</h1>
      <p>The route does not exist.</p>
      <Link to="/">Return to index</Link>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {pages.map((page) => (
        <Route
          key={page.path}
          path={page.path}
          element={<PageFrame>{page.element}</PageFrame>}
        />
      ))}
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
