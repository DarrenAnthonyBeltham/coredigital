import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import ServicesHeroView from "@/components/services/ServicesHeroView";
import StoryDivider from "@/components/ui/StoryDivider";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services & Custom Web Solutions",
  description:
    "Next.js web platforms, AI OCR internal automation, and B2B commerce rebuilds with 100% source code ownership.",
  path: "/services",
  ogTitle: "Services | CoreDigital",
  ogDescription:
    "Web platforms, AI automation, and conversion redesigns engineered for measurable operational outcomes.",
});

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <ServicesHeroView />
        <StoryDivider />
        <Services showIntro={false} />
        <StoryDivider dark />
        <Process />
        <StoryDivider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
