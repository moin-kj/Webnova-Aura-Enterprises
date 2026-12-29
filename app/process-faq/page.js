import ProcessFaqSection from "../components/processFaqSection";
import StatsSection from "../components/statsSection";
import TestimonialSection from "../components/testimonialSection";
import SubscribeSection from "../components/subscribeSection";
import DynamicPageHero from "../components/dynamicPageHero";

export const metadata = {
  title: "Process & FAQ | Design Agency",
};

export default function ProcessFaqPage() {
  return (
    <main className="min-h-screen bg-white pt-[92px] text-black">
      <DynamicPageHero
        settingKey="process_page_content"
        defaults={{
          eyebrow: "Process & FAQ",
          heading: "A clear, practical way to work together",
          description: "Learn how projects move from discovery to launch and find answers to common questions.",
        }}
      />
      <ProcessFaqSection />
      <StatsSection />
      <TestimonialSection />
      <SubscribeSection />
    </main>
  );
}
