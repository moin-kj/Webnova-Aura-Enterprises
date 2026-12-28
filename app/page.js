import HeroSection from "./components/heroSection";
import AboutSection from "./components/aboutSection";
import WhatWeDo from "./components/whatWeDo";
import StatsSection from "./components/statsSection";
import PortfolioSection from "./components/portfolioSection";
import TestimonialSection from "./components/testimonialSection";
import SubscribeSection from "./components/subscribeSection";

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-white text-black">
        <HeroSection />
        <AboutSection />
        <WhatWeDo/>
        <StatsSection />
        <PortfolioSection />
        <TestimonialSection />
        <SubscribeSection />
      </main>
    </>
  );
}
