"use client";

import { useSiteSetting } from "../../../lib/useSiteSetting";

export default function DynamicLegalPage({ settingKey, defaults }) {
  const content = useSiteSetting(settingKey, defaults);

  return (
    <main className="min-h-screen bg-white pt-[92px] text-black">
      <section className="bg-[#F8FFF9] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto container px-4 lg:px-12 2xl:px-[88px]">
          <p className="text-[18px] font-medium uppercase text-[#20B15A] sm:text-[20px]">
            {content.eyebrow}
          </p>
          <h1 className="mt-3 text-[32px] font-semibold sm:text-[44px] lg:text-[52px]">
            {content.heading}
          </h1>
          <p className="mt-4 text-[13px] text-black/45">{content.updated}</p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto container max-w-[900px] px-4 lg:px-12 2xl:px-[88px]">
          <div className="space-y-8">
            {(content.sections || []).map((section, index) => (
              <article key={`${section.title}-${index}`}>
                <h2 className="text-[22px] font-bold sm:text-[26px]">
                  {section.title}
                </h2>
                <p className="mt-3 text-[15px] leading-8 text-black/65 sm:text-[16px]">
                  {section.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
