export interface ProcessStep {
  number: string;
  title: string;
  titleId: string;
  description: string;
  descriptionId: string;
  deliverables: string[];
  deliverablesId: string[];
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    titleId: "Discovery",
    description:
      "We map the business bottleneck, target users, and hard constraints before writing a line of code — locking scope and clear milestones.",
    descriptionId:
      "Kami memetakan hambatan bisnis, kebutuhan pengguna, dan batasan teknis sebelum menulis kode — mengunci ruang lingkup dan milestone yang jelas.",
    deliverables: ["Technical audit", "Scope & milestone plan", "Success KPIs"],
    deliverablesId: ["Audit teknis", "Rencana scope & milestone", "KPI keberhasilan"],
  },
  {
    number: "02",
    title: "Architecture & Prototype",
    titleId: "Arsitektur & Prototipe",
    description:
      "Database schemas, API contracts, and critical user flows are validated up front so surprises stay in design review, not production.",
    descriptionId:
      "Skema database, kontrak API, dan alur utama divalidasi sejak awal agar revisi selesai di tahap desain, bukan di produksi.",
    deliverables: ["System architecture", "Data & API spec", "Interactive prototype"],
    deliverablesId: ["Arsitektur sistem", "Spesifikasi data & API", "Prototipe interaktif"],
  },
  {
    number: "03",
    title: "Sprint Delivery",
    titleId: "Pengiriman Sprint",
    description:
      "Reviewable increments shipped iteratively to a live staging environment. Direct access to the senior engineer building your system — zero account-manager relay.",
    descriptionId:
      "Hasil kerja terukur dikirim secara bertahap ke lingkungan staging aktif. Komunikasi langsung dengan engineer senior tanpa perantara account manager.",
    deliverables: ["Staging demos", "CI/CD pipeline", "Performance checks"],
    deliverablesId: ["Demo staging", "Pipeline CI/CD", "Uji performa"],
  },
  {
    number: "04",
    title: "Handover & 100% Code Ownership",
    titleId: "Serah Terima & 100% Kepemilikan Kode",
    description:
      "We deploy, instrument analytics, document every decision, and transfer full Git repository and cloud access directly to your team — zero vendor lock-in.",
    descriptionId:
      "Kami deploy ke produksi, memasang analitik, mendokumentasikan sistem, dan menyerahkan seluruh repositori Git serta akses cloud — tanpa vendor lock-in.",
    deliverables: ["Full repo ownership", "Runbooks & docs", "Team handover"],
    deliverablesId: ["Akses penuh repo", "Panduan & dokumentasi", "Sesi serah terima"],
  },
];
