import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import StoryDivider from "@/components/ui/StoryDivider";

export const metadata = {
  title: "Kontak & Konsultasi Proyek",
  description:
    "Diskusikan kebutuhan website custom, otomasi AI OCR, atau redesign konversi dengan engineer senior CoreDigital di Jakarta.",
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
