import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import PlatformEcosystem from "@/components/three/PlatformEcosystem";
import WorksPreview from "@/components/WorksPreview";
import Services from "@/components/Services";
import InteractiveShowcase from "@/components/showcase/InteractiveShowcase";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import Industries from "@/components/Industries";
import WhyChooseUs from "@/components/WhyChooseUs";
import Faq from "@/components/Faq";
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
        <StoryDivider />
        <Stats />
        <div className="cvSection">
          <PlatformEcosystem />
        </div>
        <div className="cvSection">
          <WorksPreview />
        </div>
        <div className="cvSection">
          <Services />
        </div>
        <div className="cvSection">
          <InteractiveShowcase />
        </div>
        <div className="cvSection">
          <Process />
        </div>
        <div className="cvSection">
          <Pricing />
        </div>
        <div className="cvSection">
          <StoryDivider />
          <Industries />
        </div>
        <div className="cvSection">
          <StoryDivider />
          <WhyChooseUs />
        </div>
        <div className="cvSection">
          <StoryDivider />
          <Faq />
        </div>
        <div className="cvSection">
          <StoryDivider />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
