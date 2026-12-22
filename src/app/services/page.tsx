import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import ServicesHeroView from "@/components/services/ServicesHeroView";
import StoryDivider from "@/components/ui/StoryDivider";
import { site } from "@/data/site";

export const metadata = {
  title: "Services & Custom Web Solutions",
  description:
    "High-performance web platforms, AI OCR internal automation, and high-converting e-commerce redesigns — with 100% source code ownership.",
  alternates: {
    canonical: `${site.url}/services`,
  },
  openGraph: {
    title: "Services — CoreDigital",
    description:
      "Web platforms, AI automation, and conversion redesigns engineered for measurable business outcomes.",
    url: `${site.url}/services`,
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main>
        <ServicesHeroView />
        <StoryDivider variant="horizon-dark" from="#f5f7ff" to="#09112e" glow="mixed" />
        <Services showIntro={false} />
        <StoryDivider variant="beam-fade" from="#09112e" to="#0a1238" glow="indigo" />
        <Process />
        <StoryDivider variant="horizon-light" from="#0a1238" to="#ffffff" glow="cyan" flip />
        <Contact />
        <StoryDivider variant="horizon-dark" from="#ffffff" to="#070e26" glow="cyan" />
      </main>
      <Footer />
    </>
  );
}
