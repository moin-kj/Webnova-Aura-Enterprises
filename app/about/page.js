import AboutSection from "../components/aboutSection";
import StatsSection from "../components/statsSection";
import WhatWeDo from "../components/whatWeDo";
import SubscribeSection from "../components/subscribeSection";

export const metadata = {
  title: "About Us | Design Agency",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white pt-[92px] text-black">
      <AboutSection />
      <StatsSection />
      <WhatWeDo />
      <SubscribeSection />
    </main>
  );
}
