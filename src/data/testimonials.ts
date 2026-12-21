export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Core Web Vitals, LCP, and CLS aren't an afterthought bolted on before launch. Every page, query, and asset pipeline is engineered for speed and search visibility from day one.",
    name: "Performance by default",
    role: "Core Web Vitals & SEO",
    company: "Multi-market web delivery",
  },
  {
    quote:
      "No account-manager layers or ticket queues. You work directly with the senior full-stack engineer designing your schema, Go or Laravel APIs, and React, Next.js, or Vue interface.",
    name: "Direct senior execution",
    role: "Founder-led engineering",
    company: "Jakarta & SEA",
  },
  {
    quote:
      "Clean API contracts, modular TypeScript components, and practical CMS tooling mean your internal content, SEO, and engineering teams can own and extend what ships.",
    name: "Built to hand over",
    role: "100% code ownership",
    company: "Zero vendor lock-in",
  },
];
