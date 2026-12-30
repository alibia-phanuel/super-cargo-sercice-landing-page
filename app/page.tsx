import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Services from "@/components/sections/Services";
import HowItWorks from "@/components/sections/HowItWorks";
import SpecialOffer from "@/components/sections/SpecialOffer";
import Pricing from "@/components/sections/Pricing";
import WhyUs from "@/components/sections/WhyUs";
import Coverage from "@/components/sections/Coverage";
import Offices from "@/components/sections/Offices";
import Tracking from "@/components/sections/Tracking";
import QuoteForm from "@/components/sections/QuoteForm";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import NewYearBanner from "@/components/layout/NewYearBanner";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <HowItWorks />
        <SpecialOffer />
        <Pricing />
        <WhyUs />
        <Coverage />
        <Offices />
        <Tracking />
        <QuoteForm />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
      <NewYearBanner />
    </>
  );
}
