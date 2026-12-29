import PortfolioSection from "../components/portfolioSection";
import StatsSection from "../components/statsSection";
import TestimonialSection from "../components/testimonialSection";
import SubscribeSection from "../components/subscribeSection";

export const metadata = {
  title: "Portfolio | Design Agency",
};

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-white pt-[92px] text-black">
      <PortfolioSection />
      <StatsSection />
      <TestimonialSection />
      <SubscribeSection />
    </main>
  );
}
