export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We map the business bottleneck, target users, and hard constraints before writing a line of code — locking scope and clear milestones.",
    deliverables: ["Technical audit", "Scope & milestone plan", "Success KPIs"],
  },
  {
    number: "02",
    title: "Architecture & Prototype",
    description:
      "Database schemas, API contracts, and critical user flows are validated up front so surprises stay in design review, not production.",
    deliverables: ["System architecture", "Data & API spec", "Interactive prototype"],
  },
  {
    number: "03",
    title: "Sprint Delivery",
    description:
      "Reviewable increments shipped iteratively to a live staging environment. Direct access to the senior engineer building your system — zero account-manager relay.",
    deliverables: ["Staging demos", "CI/CD pipeline", "Performance checks"],
  },
  {
    number: "04",
    title: "Handover & 100% Code Ownership",
    description:
      "We deploy, instrument analytics, document every decision, and transfer full Git repository and cloud access directly to your team — zero vendor lock-in.",
    deliverables: ["Full repo ownership", "Runbooks & docs", "Team handover"],
  },
];
