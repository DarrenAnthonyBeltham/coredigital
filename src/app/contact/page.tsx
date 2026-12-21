import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";

export const metadata = {
  title: "Contact",
  description:
    "Tell CoreDigital about the constraint you're stuck against. We'll reply within one business day with an honest read on fit and scope.",
};

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main>
        <Contact standalone />
      </main>
      <Footer />
    </>
  );
}
