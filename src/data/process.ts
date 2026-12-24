export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const processSteps: ProcessStep[] = [
  {
    number: "1",
    title: "Discovery",
    description:
      "We map the business bottleneck, target users, and hard constraints before writing a line of code, locking scope and clear milestones.",
    deliverables: ["Technical audit", "Scope & milestone plan", "Success KPIs"],
  },
  {
    number: "2",
    title: "Architecture & Prototype",
    description:
      "Database schemas, API contracts, and critical user flows are validated up front so surprises stay in design review, not production.",
    deliverables: ["System architecture", "Data & API spec", "Interactive prototype"],
  },
  {
    number: "3",
    title: "Sprint Delivery",
    description:
      "Reviewable increments shipped iteratively to a live staging environment, with direct access to the senior engineer building your system and zero account-manager relay.",
    deliverables: ["Staging demos", "CI/CD pipeline", "Performance checks"],
  },
  {
    number: "4",
    title: "Handover & Full Code Ownership",
    description:
      "We deploy, instrument analytics, document every decision, and transfer full Git repository and cloud access directly to your team with zero vendor lock-in.",
    deliverables: ["Full repo ownership", "Runbooks & docs", "Team handover"],
  },
];
