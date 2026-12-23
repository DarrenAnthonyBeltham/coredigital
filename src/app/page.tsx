import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import WorksPreview from "@/components/WorksPreview";
import Services from "@/components/Services";
import InteractiveShowcase from "@/components/showcase/InteractiveShowcase";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import Industries from "@/components/Industries";
import WhyChooseUs from "@/components/WhyChooseUs";
import Faq from "@/components/Faq";
import ScopeBuilder from "@/components/ScopeBuilder";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StoryDivider from "@/components/ui/StoryDivider";
import { FaqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
};

export default function Home() {
  return (
    <>
      <FaqSchema />
      <Navigation />
      <main id="main-content">
        <Hero />
        <StoryDivider variant="horizon-dark" from="#f3f6ff" to="#070e26" glow="cyan" />
        <Stats />
        <StoryDivider variant="horizon-light" from="#070e26" to="#ffffff" glow="mixed" flip />
        <WorksPreview />
        <StoryDivider variant="horizon-dark" from="#f7f4ff" to="#09112e" glow="violet" />
        <Services />
        <StoryDivider variant="horizon-light" from="#09112e" to="#f5f3ff" glow="cyan" flip />
        <InteractiveShowcase />
        <StoryDivider variant="horizon-dark" from="#f0f4ff" to="#0a1238" glow="indigo" flip />
        <Process />
        <StoryDivider variant="horizon-light" from="#0a1238" to="#ffffff" glow="cyan" />
        <Pricing />
        <StoryDivider variant="beam-fade" from="#f8faff" to="#f0f7ff" glow="cyan" />
        <Industries />
        <StoryDivider variant="beam-fade" from="#eef2ff" to="#f8faff" glow="indigo" />
        <WhyChooseUs />
        <StoryDivider variant="beam-fade" from="#f3f6ff" to="#f3f6ff" glow="violet" />
        <Faq />
        <StoryDivider variant="beam-fade" from="#f1f5ff" to="#f5f7ff" glow="mixed" />
        <ScopeBuilder />
        <Contact />
        <StoryDivider variant="horizon-dark" from="#ffffff" to="#070e26" glow="cyan" />
      </main>
      <Footer />
    </>
  );
}
