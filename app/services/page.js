import WhatWeDo from "../components/whatWeDo";
import StatsSection from "../components/statsSection";
import PortfolioSection from "../components/portfolioSection";
import SubscribeSection from "../components/subscribeSection";
import DynamicPageHero from "../components/dynamicPageHero";
import { buildMetadata } from "../../lib/buildMetadata";

export const metadata = await buildMetadata("services");

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white pt-[92px] text-black">
      <DynamicPageHero
        settingKey="services_page_content"
        defaults={{
          eyebrow: "Our Services",
          heading: "Digital services built for growth",
          description: "Explore our website, e-commerce and maintenance services.",
        }}
      />
      <WhatWeDo />
      <StatsSection />
      <PortfolioSection />
      <SubscribeSection />
    </main>
  );
}
