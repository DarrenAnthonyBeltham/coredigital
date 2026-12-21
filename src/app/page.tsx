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

export default function Home() {
  return (
    <>
      <FaqSchema locale="id" />
      <Navigation locale="id" />
      <main>
        <Hero locale="id" />
        <StoryDivider variant="horizon-dark" from="#f3f6ff" to="#070e26" glow="cyan" />
        <Stats locale="id" />
        <StoryDivider variant="horizon-light" from="#070e26" to="#f5f3ff" glow="mixed" flip />
        <InteractiveShowcase locale="id" />
        <StoryDivider variant="horizon-dark" from="#f0f4ff" to="#09112e" glow="violet" />
        <Services locale="id" />
        <StoryDivider variant="horizon-light" from="#09112e" to="#ffffff" glow="cyan" flip />
        <Pricing locale="id" />
        <StoryDivider variant="horizon-dark" from="#f8faff" to="#0a1238" glow="indigo" flip />
        <Process locale="id" />
        <StoryDivider variant="horizon-light" from="#0a1238" to="#f8faff" glow="cyan" />
        <WhyChooseUs locale="id" />
        <StoryDivider variant="beam-fade" from="#f3f6ff" glow="violet" />
        <Faq locale="id" />
        <StoryDivider variant="wave-tilt" from="#f1f5ff" to="#ffffff" glow="mixed" flip />
        <Contact locale="id" />
        <StoryDivider variant="horizon-dark" from="#ffffff" to="#070e26" glow="cyan" />
      </main>
      <Footer locale="id" />
    </>
  );
}
