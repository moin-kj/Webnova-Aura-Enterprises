import WhatWeDo from "../components/whatWeDo";
import StatsSection from "../components/statsSection";
import PortfolioSection from "../components/portfolioSection";
import SubscribeSection from "../components/subscribeSection";

export const metadata = {
  title: "Services | Design Agency",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white pt-[92px] text-black">
      <WhatWeDo />
      <StatsSection />
      <PortfolioSection />
      <SubscribeSection />
    </main>
  );
}
