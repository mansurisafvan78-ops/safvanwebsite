import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { PainSolution } from "@/components/sections/PainSolution";
import { ProcessBenefits } from "@/components/sections/ProcessBenefits";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { SocialProof } from "@/components/sections/SocialProof";
import { Testimonials } from "@/components/sections/Testimonials";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PainSolution />
        <Services />
        <SocialProof />
        <Projects />
        <Testimonials />
        <ProcessBenefits />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
