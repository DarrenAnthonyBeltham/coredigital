import {
  SiNextdotjs,
  SiReact,
  SiVuedotjs,
  SiTypescript,
  SiTailwindcss,
  SiGo,
  SiLaravel,
  SiPhp,
  SiMysql,
  SiMongodb,
  SiWordpress,
  SiGoogletagmanager,
  SiVercel,
  SiGit,
  SiNodedotjs,
  SiFigma,
} from "react-icons/si";
import { IconType } from "react-icons";

export interface TechCategory {
  title: string;
  items: string[];
  icon: IconType;
}

export const techCategories: TechCategory[] = [
  {
    title: "Frontend & web",
    icon: SiReact,
    items: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS", "HTML / CSS"],
  },
  {
    title: "Backend & APIs",
    icon: SiGo,
    items: ["Go (Golang)", "Laravel", "PHP", "Node.js", "RESTful APIs"],
  },
  {
    title: "Databases",
    icon: SiMysql,
    items: ["MySQL", "MongoDB", "Relational modeling", "Query optimization"],
  },
  {
    title: "CMS & localization",
    icon: SiWordpress,
    items: ["Headless WordPress", "Custom PHP APIs", "Multi-locale i18n", "Technical SEO"],
  },
  {
    title: "Automation & payments",
    icon: SiLaravel,
    items: ["Mindee AI OCR", "Xendit Disbursements", "Multi-tier Approvals", "ERP Workflows"],
  },
  {
    title: "Performance & delivery",
    icon: SiGoogletagmanager,
    items: ["Core Web Vitals", "LCP & CLS Tuning", "GTM Attribution", "Git & CI/CD", "Vercel"],
  },
];

export const techMarquee: IconType[] = [
  SiNextdotjs,
  SiReact,
  SiVuedotjs,
  SiTypescript,
  SiTailwindcss,
  SiGo,
  SiLaravel,
  SiPhp,
  SiMysql,
  SiMongodb,
  SiWordpress,
  SiNodedotjs,
  SiGoogletagmanager,
  SiVercel,
  SiGit,
  SiFigma,
];
