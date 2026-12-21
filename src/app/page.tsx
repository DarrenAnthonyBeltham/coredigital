import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import WorksPreview from "@/components/WorksPreview";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Process from "@/components/Process";
import TechStack from "@/components/TechStack";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <WorksPreview />
        <Stats />
        <Services />
        <Process />
        <TechStack />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
