import AboutSection from "../components/aboutSection";
import StatsSection from "../components/statsSection";
import WhatWeDo from "../components/whatWeDo";
import SubscribeSection from "../components/subscribeSection";
import DynamicPageHero from "../components/dynamicPageHero";
import { buildMetadata } from "../../lib/buildMetadata";

export const metadata = await buildMetadata("about");

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white pt-[92px] text-black">
      <DynamicPageHero
        settingKey="about_page_content"
        defaults={{
          eyebrow: "About Us",
          heading: "Strategy, design and development for growing businesses",
          description: "Learn how Webnova Aura Enterprises approaches practical, accessible digital projects.",
        }}
      />
      <AboutSection />
      <StatsSection />
      <WhatWeDo />
      <SubscribeSection />
    </main>
  );
}
