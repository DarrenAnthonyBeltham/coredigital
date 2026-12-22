import KeywordLanding from "@/components/seo/KeywordLanding";
import { site } from "@/data/site";

export const metadata = {
  title: "AI Automation Services — OCR Invoice & Approval Workflows",
  description:
    "AI automation services: extract PDF and photo invoices with AI OCR, automate multi-level purchase approvals and integrate vendor payouts without spreadsheets.",
  alternates: {
    canonical: `${site.url}/ai-automation-services`,
  },
  openGraph: {
    title: "AI Automation Services & OCR Invoice — CoreDigital",
    description:
      "Save finance and operations hours with AI OCR automation, multi-level approvals and clean audit logs.",
    url: `${site.url}/ai-automation-services`,
    type: "website",
  },
};

export default function OtomasiAiPage() {
  return (
    <KeywordLanding
      config={{
        path: "/ai-automation-services",
        eyebrow: "AI Workflow Automation · Indonesia & SEA",
        h1Main: "AI Automation Services",
        h1Em: "& OCR Invoice.",
        lead: "Stop retyping invoice PDFs into spreadsheets and chasing approvals in group chats. We design AI OCR automation, multi-level approval flows and integrated vendor payouts that immediately save your team hours of work.",
        serviceName: "AI Automation Services & OCR Invoice",
        serviceDescription:
          "AI OCR document automation systems, multi-level approval workflows, automated notifications and payment gateway integrations for businesses.",
        waMessage:
          "Hi CoreDigital, I'm interested in automating invoice entry and approvals with AI OCR.",
        breadcrumbLabel: "AI Automation Services",
        relatedServiceHref: "/services/ai-automation",
        relatedServiceLabel: "Explore AI OCR Automation Workflows",
        highlights: [
          { value: "OCR", label: "Automated invoice extraction" },
          { value: "Multi", label: "Multi-level approvals" },
          { value: "Audit", label: "Complete timestamped trail" },
          { value: "100%", label: "Owned by your company" },
        ],
        painTitle: "Operational bottlenecks that AI OCR solves fastest",
        pains: [
          {
            title: "Manual invoice & PO entry drains team time",
            desc: "Copying vendor names, invoice numbers, due dates and amounts one by one is highly prone to typos.",
          },
          {
            title: "Approvals get stuck in chat or email",
            desc: "Important documents get buried, vendor payments run late and status is hard to track.",
          },
          {
            title: "Financial reconciliation eats up days",
            desc: "Without a centralized audit log, matching payment proofs and approvals takes days every month-end.",
          },
        ],
        deliverablesTitle: "Practical automation modules from document to payment",
        deliverables: [
          {
            title: "Automated document scanning (AI OCR)",
            desc: "Upload PDFs or photos of receipts and invoices — key data is extracted into structured fields ready for verification.",
          },
          {
            title: "Approval rules by amount & division",
            desc: "Route requests automatically from Supervisor to Director, with full status notifications.",
          },
          {
            title: "Payment gateway integration & accounting exports",
            desc: "Reduce transfer errors with verified payment data and clean report exports.",
          },
          {
            title: "Access control & data security",
            desc: "Financial documents are stored securely with strict permissions and ready for internal audit requirements.",
          },
        ],
        faqs: [
          {
            q: "What types of documents can AI OCR read?",
            a: "Typically vendor invoices, purchase orders (PO), operational receipts, delivery notes and standard request forms in PDF or image format.",
          },
          {
            q: "Does the system still include a human verification step?",
            a: "Yes. We always include a fast verification screen before data enters final approval or payout so accuracy stays high.",
          },
          {
            q: "Do we have to replace our entire ERP right away?",
            a: "No. Many clients start with one high-volume workflow (such as invoices and approvals), then integrate it with existing systems.",
          },
        ],
      }}
    />
  );
}
