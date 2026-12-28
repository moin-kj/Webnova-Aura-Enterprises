import HeroSection from "./components/heroSection";
import WhatWeDo from "./components/whatWeDo";

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-white text-black">
        <HeroSection />
        <WhatWeDo/>
      </main>
    </>
  );
}
