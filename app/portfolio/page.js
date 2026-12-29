import PortfolioSection from "../components/portfolioSection";
import StatsSection from "../components/statsSection";
import TestimonialSection from "../components/testimonialSection";
import SubscribeSection from "../components/subscribeSection";
import DynamicPageHero from "../components/dynamicPageHero";

export const metadata = {
  title: "Portfolio | Design Agency",
};

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-white pt-[92px] text-black">
      <DynamicPageHero
        settingKey="portfolio_page_content"
        defaults={{
          eyebrow: "Our Portfolio",
          heading: "Explore fictional agency concepts",
          description: "Selected demonstration concepts clearly identified as not being real client projects.",
        }}
      />
      <PortfolioSection />
      <StatsSection />
      <TestimonialSection />
      <SubscribeSection />
    </main>
  );
}
