"use client";

import { useSiteSetting } from "../../../lib/useSiteSetting";

export default function DynamicPageHero({ settingKey, defaults }) {
  const content = useSiteSetting(settingKey, defaults);

  return (
    <section className="bg-[#F8FFF9] pb-12 pt-16 sm:pb-16 sm:pt-20 lg:pb-20 lg:pt-24">
      <div className="mx-auto container px-4 lg:px-12 2xl:px-[88px]">
        {content.eyebrow && (
          <p className="text-[18px] font-medium uppercase text-[#20B15A] sm:text-[20px]">
            {content.eyebrow}
          </p>
        )}
        <h1 className="mt-3 max-w-[760px] text-[32px] font-semibold leading-[1.18] sm:text-[44px] lg:text-[52px]">
          {content.heading}
        </h1>
        {content.description && (
          <p className="mt-5 max-w-[680px] text-[16px] leading-7 text-black/60 sm:text-[18px]">
            {content.description}
          </p>
        )}
        {content.ctaText && (
          <a
            href={content.ctaHref || "#"}
            className="mt-8 inline-flex rounded-2xl border border-[#20B15A] bg-[#20B15A] px-7 py-4 text-[17px] font-medium text-white transition-colors hover:bg-[#189B4E]"
          >
            {content.ctaText}
          </a>
        )}
      </div>
    </section>
  );
}
