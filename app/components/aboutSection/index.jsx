"use client";

import { FiCheckCircle } from "react-icons/fi";
import { useSiteSetting } from "../../../lib/useSiteSetting";

export default function AboutSection() {
  const content = useSiteSetting("about_content", {
    eyebrow: "About Us",
    heading: "We help brands grow with purpose",
    description: "We are a digital agency focused on helping businesses grow through strategy, design, and development.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=85",
    badge: "10+",
    badgeText: "Years of Experience",
    highlights: ["Strategy focused on measurable growth", "Modern, responsive and accessible design"],
    ctaText: "Explore Our Work",
    ctaHref: "#portfolio",
  });

  return (
    <section id="about" className="bg-white pt-12 lg:pt-24 pb-12">
      <div className="mx-auto container grid items-center gap-12 px-4 lg:grid-cols-2 lg:px-12 2xl:px-[88px]">
        <div className="relative mx-auto order-2 h-[360px] w-full max-w-[560px] sm:h-[460px] lg:order-1">
          <div className="absolute bottom-0 left-0 h-[82%] w-[82%] rounded-[24px] bg-[#D7F5DC]" />
          <div className="absolute right-0 top-0 h-[82%] w-[82%] overflow-hidden rounded-[24px]">
            <img
              src={content.image}
              alt="Creative agency team working together"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute bottom-2 right-2 grid h-[110px] p-6 w-[140px] place-items-center rounded-[20px] bg-[#20B15A] text-center text-white shadow-xl sm:h-[160px] sm:w-[160px]">
          
              <strong className="block text-[34px] leading-none sm:text-[42px]">{content.badge}</strong>
              <span className="mt-2 block text-[12px] font-medium sm:text-[14px]">
                {content.badgeText}
              </span>
          
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-[18px] font-medium uppercase text-[#20B15A] sm:text-[20px]">
            {content.eyebrow}
          </p>
          <h2 className="mt-3 max-w-[620px] text-[26px] font-semibold leading-[1.25] sm:text-[32px] lg:text-[30px]">
            {content.heading}
          </h2>
          <p className="mt-3 md:mt-6 max-w-[570px] text-[17px] leading-8 text-black/70">
            {content.description}
          </p>

          <ul className="mt-3 md:mt-8 space-y-4">
            {(content.highlights || []).map((highlight) => (
              <li key={highlight} className="flex items-center gap-3 text-[16px] font-medium">
                <FiCheckCircle
                  aria-hidden="true"
                  className="shrink-0 text-[24px] text-[#20B15A]"
                  strokeWidth={2}
                />
                {highlight}
              </li>
            ))}
          </ul>

          <a
            href={content.ctaHref}
            className="mt-9 inline-flex bg-[#20B15A] rounded-2xl border border-[#20B15A] hover:bg-[#20B15A]/90 px-7 py-3 lg:py-4 text-[17px] font-medium text-white transition-colors"
          >
            {content.ctaText}
          </a>
        </div>
      </div>
    </section>
  );
}
