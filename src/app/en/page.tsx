import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import InteractiveShowcase from "@/components/showcase/InteractiveShowcase";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Process from "@/components/Process";
import WhyChooseUs from "@/components/WhyChooseUs";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StoryDivider from "@/components/ui/StoryDivider";
import { FaqSchema } from "@/components/JsonLd";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "CoreDigital — Software Engineering Studio · Jakarta & SEA",
  description:
    "Custom web apps, AI automation workflows, and high-performance Next.js platforms built in Jakarta for Southeast Asian businesses. 100% client code ownership.",
  alternates: {
    canonical: `${site.url}/en`,
    languages: {
      id: site.url,
      en: `${site.url}/en`,
      "x-default": site.url,
    },
  },
  openGraph: {
    title: "CoreDigital — Custom Web Apps & Automation Studio · Jakarta & SEA",
    description:
      "Production web platforms, AI workflows, and conversion-focused builds — without agency bloat. Accepting Q1 2027 projects.",
    url: `${site.url}/en`,
    locale: "en_US",
    alternateLocale: ["id_ID"],
    type: "website",
  },
};

export default function EnglishHome() {
  return (
    <div lang="en">
      <FaqSchema locale="en" />
      <Navigation locale="en" />
      <main>
        <Hero locale="en" />
        <StoryDivider variant="horizon-dark" from="#f3f6ff" to="#070e26" glow="cyan" />
        <Stats locale="en" />
        <StoryDivider variant="horizon-light" from="#070e26" to="#f5f3ff" glow="mixed" flip />
        <InteractiveShowcase locale="en" />
        <StoryDivider variant="horizon-dark" from="#f0f4ff" to="#09112e" glow="violet" />
        <Services locale="en" />
        <StoryDivider variant="horizon-light" from="#09112e" to="#ffffff" glow="cyan" flip />
        <Pricing locale="en" />
        <StoryDivider variant="horizon-dark" from="#f8faff" to="#0a1238" glow="indigo" flip />
        <Process locale="en" />
        <StoryDivider variant="horizon-light" from="#0a1238" to="#f8faff" glow="cyan" />
        <WhyChooseUs locale="en" />
        <StoryDivider variant="beam-fade" from="#f3f6ff" glow="violet" />
        <Faq locale="en" />
        <StoryDivider variant="wave-tilt" from="#f1f5ff" to="#ffffff" glow="mixed" flip />
        <Contact locale="en" />
        <StoryDivider variant="horizon-dark" from="#ffffff" to="#070e26" glow="cyan" />
      </main>
      <Footer locale="en" />
    </div>
  );
}
