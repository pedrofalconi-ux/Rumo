import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemComparison from "@/components/ProblemComparison";
import HowItWorks from "@/components/HowItWorks";
import TravelerExperience from "@/components/TravelerExperience";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import LandingAudit from "@/components/LandingAudit";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow navy-page">
        <Hero />
        <ProblemComparison />
        <HowItWorks />
        <TravelerExperience />
        <Features />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
      <ScrollReveal />
      <div aria-hidden="true" className="screen-bottom-blur" />
      <LandingAudit />
    </>
  );
}
