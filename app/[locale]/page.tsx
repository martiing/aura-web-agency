import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Work from "@/components/sections/Work";
import Intake from "@/components/sections/Intake";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import IntakeWizard from "@/components/IntakeWizard";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Process />
        <Work />
        <Intake />
        <Contact />
      </main>
      <Footer />
      <IntakeWizard />
    </>
  );
}
