import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import StoryDivider from "@/components/ui/StoryDivider";
import { site } from "@/data/site";

export const metadata = {
  title: "Contact & Project Consultation",
  description:
    "Discuss a custom website, AI OCR automation, or conversion redesign with a senior CoreDigital engineer in Jakarta.",
  alternates: {
    canonical: `${site.url}/contact`,
  },
  openGraph: {
    title: "Contact CoreDigital — Start a Project",
    description:
      "Talk directly with a senior engineer about custom web platforms, AI automation, and conversion-focused builds.",
    url: `${site.url}/contact`,
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main>
        <Contact standalone />
        <StoryDivider variant="horizon-dark" from="#ffffff" to="#070e26" glow="cyan" />
      </main>
      <Footer />
    </>
  );
}
