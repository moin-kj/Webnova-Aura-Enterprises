import HeroSection from "./components/heroSection";
import AboutSection from "./components/aboutSection";
import WhatWeDo from "./components/whatWeDo";
import StatsSection from "./components/statsSection";
import PortfolioSection from "./components/portfolioSection";
import TestimonialSection from "./components/testimonialSection";
import SubscribeSection from "./components/subscribeSection";
import ProcessFaqSection from "./components/processFaqSection";

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-white text-black">
        <HeroSection />
        <AboutSection />
        <WhatWeDo/>
        <StatsSection />
        <PortfolioSection />
        <ProcessFaqSection />
        <TestimonialSection />
        <SubscribeSection />
      </main>
    </>
  );
}
