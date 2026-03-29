import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Tiers from "./components/Tiers";
import HowItWorks from "./components/HowItWorks";
import Comparison from "./components/Comparison";
import Features from "./components/Features";
import WaitlistForm from "./components/WaitlistForm";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Tiers />
        <HowItWorks />
        <Comparison />
        <Features />
        <WaitlistForm />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
