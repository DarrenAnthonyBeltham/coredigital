import KeywordLanding from "@/components/seo/KeywordLanding";
import { site } from "@/data/site";

export const metadata = {
  title: "Web App Development — Custom Dashboards & Internal Tools",
  description:
    "Full-stack web app development: internal portals, approval workflows and KPI dashboards that are secure, fast and 100% owned by your company.",
  alternates: {
    canonical: `${site.url}/web-app-development`,
  },
  openGraph: {
    title: "Web App Development & Custom Dashboards — CoreDigital",
    description:
      "Build operational web apps, B2B portals and custom KPI dashboards without agency bureaucracy.",
    url: `${site.url}/web-app-development`,
    type: "website",
  },
};

export default function AplikasiWebPage() {
  return (
    <KeywordLanding
      config={{
        path: "/web-app-development",
        eyebrow: "Custom Web Applications · Jakarta & SEA",
        h1Main: "Web App Development",
        h1Em: "& Custom Dashboards.",
        lead: "Replace messy spreadsheets and scattered group chats with internal web apps, customer portals or KPI dashboards that are clean, fast and engineered around your company's workflows.",
        serviceName: "Web App Development & Custom Dashboards",
        serviceDescription:
          "Full-stack web app development, B2B and partner portals, role-based access control (RBAC) approval systems and KPI analytics dashboards.",
        waMessage:
          "Hi CoreDigital, I'd like to discuss web app development or a custom dashboard.",
        breadcrumbLabel: "Web App Development",
        relatedServiceHref: "/services/full-stack-apps",
        relatedServiceLabel: "Explore Full-Stack Web Apps",
        highlights: [
          { value: "RBAC", label: "Role-based access control" },
          { value: "API", label: "Third-party integrations ready" },
          { value: "KPI", label: "Real-time dashboards" },
          { value: "100%", label: "Source code owned by you" },
        ],
        painTitle: "Signs your business needs a custom web app",
        pains: [
          {
            title: "Shared spreadsheets drift out of sync",
            desc: "When many staff edit the same file, data versions become confusing and it's hard to trace who changed what.",
          },
          {
            title: "Off-the-shelf software doesn't fit your SOPs",
            desc: "Per-user subscription costs keep climbing while your team still has to handle core tasks manually.",
          },
          {
            title: "Management reporting arrives too late",
            desc: "Owners and managers wait on manual weekly recaps to see sales, project or cash-flow performance.",
          },
        ],
        deliverablesTitle: "An app architecture built for daily team use",
        deliverables: [
          {
            title: "Role-based access control (RBAC) & audit trails",
            desc: "Securely separate views and permissions across admins, supervisors, finance and leadership.",
          },
          {
            title: "Payment gateway, WhatsApp & ERP integrations",
            desc: "Connect the app to tools your company already uses so data flows automatically with no double entry.",
          },
          {
            title: "Fast interface on desktop & mobile",
            desc: "Field and office teams can process approvals, check statuses and enter data with ease.",
          },
          {
            title: "Documentation & full handover",
            desc: "You receive a clean repository, architecture documentation and post-launch warranty support.",
          },
        ],
        faqs: [
          {
            q: "Can it integrate with our existing systems or databases?",
            a: "Yes. We can design REST APIs to connect the new app with your databases, accounting software, payment gateways or internal services.",
          },
          {
            q: "Is company data secure and confidential?",
            a: "We're ready to sign an NDA before deep technical discussions, and all database and cloud accounts are registered in your company's name.",
          },
          {
            q: "How does your pricing work?",
            a: "All quotes are provided privately based on module complexity once we understand the workflow you want to digitize.",
          },
        ],
      }}
    />
  );
}
