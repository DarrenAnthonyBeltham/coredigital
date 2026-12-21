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
      "We map the business goal, the constraints, and the risks before a line of code is written. Architecture decisions get cheaper the earlier they happen.",
    deliverables: ["Technical audit", "Scope & risk map", "Success metrics"],
  },
  {
    number: "02",
    title: "Architecture",
    description:
      "Data models, system boundaries, and interface contracts are designed up front. We prototype the critical paths so surprises stay in Figma, not production.",
    deliverables: ["System design doc", "Data model", "Clickable prototype"],
  },
  {
    number: "03",
    title: "Build",
    description:
      "Small, reviewable increments shipped on a weekly cadence. Every merge is tested, every environment mirrors production, and you see progress continuously.",
    deliverables: ["Weekly demos", "CI/CD pipeline", "Test coverage"],
  },
  {
    number: "04",
    title: "Launch & scale",
    description:
      "We harden, instrument, and hand over. Monitoring, runbooks, and a documented architecture mean your team can own the system after we leave.",
    deliverables: ["Observability", "Runbooks", "Knowledge transfer"],
  },
];
