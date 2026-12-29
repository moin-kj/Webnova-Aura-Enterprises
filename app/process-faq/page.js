import ProcessFaqSection from "../components/processFaqSection";
import StatsSection from "../components/statsSection";
import TestimonialSection from "../components/testimonialSection";
import SubscribeSection from "../components/subscribeSection";

export const metadata = {
  title: "Process & FAQ | Design Agency",
};

export default function ProcessFaqPage() {
  return (
    <main className="min-h-screen bg-white pt-[92px] text-black">
      <ProcessFaqSection />
      <StatsSection />
      <TestimonialSection />
      <SubscribeSection />
    </main>
  );
}
