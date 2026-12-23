import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import StoryDivider from "@/components/ui/StoryDivider";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact & Project Consultation",
  description:
    "Discuss a custom website, AI OCR automation, or conversion redesign with a senior CoreDigital engineer in Jakarta.",
  path: "/contact",
  ogTitle: "Contact CoreDigital — Start a Project",
  ogDescription:
    "Talk directly with a senior engineer about custom web platforms, AI automation, and conversion-focused builds.",
});

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <Contact standalone />
        <StoryDivider variant="horizon-dark" from="#ffffff" to="#070e26" glow="cyan" />
      </main>
      <Footer />
    </>
  );
}
