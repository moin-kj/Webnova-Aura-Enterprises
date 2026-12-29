"use client";

import LogoSwiper from "./LogoSwiper";
import { defaultHeroSettings } from "../../../lib/siteSettings";
import { useSiteSetting } from "../../../lib/useSiteSetting";

const HeroSection = () => {
  const heroButton = useSiteSetting("hero", defaultHeroSettings);
  const content = useSiteSetting("hero_content", {
    heading: "Increase Your Customers Loyalty and Satisfaction",
    description: "We help businesses like yours earn more customers, stand out from competitors and make more money",
    ctaText: "Get Started",
    ctaHref: "#services",
    image: "/hero-bg.png",
  });

  return (
    <>
      <section id="home" className="pb-12 bg-[#D7F5DC]">
          <div className="pt-12 md:pt-18 lg:pt-0">
            <div className="mx-auto container px-4 lg:px-12 2xl:px-[88px] items-center gap-10 pt-16 flex flex-col justify-between lg:flex-row">
              <div className="w-full lg:w-[50%] flex flex-col items-start justify-center gap-6">
                <h1 className="text-[30px] pr-12 font-bold leading-[1.15] sm:text-5xl lg:text-4xl xl:text-[54px]">
                  {content.heading}
                </h1>
                <p className="lg:mt-2 max-w-[470px] text-[17px] leading-7">
                  {content.description}
                </p>
                <a
                  href={content.ctaHref || heroButton.ctaHref}
                  className="rounded-2xl text-[17px] font-[500] bg-[#20B15A] px-5 py-3 text-white border border-[#20B15A] hover:bg-[#20B15A]/90 transition-colors"
                >
                  {content.ctaText || heroButton.ctaText}
                </a>
              </div>

              <div className="relative mx-auto h-[300px] lg:h-[460px] xl:h-[590px] w-full lg:w-[50%] overflow-hidden">
                <img
                  src={content.image}
                  alt="Smiling customer"
                  className="object-contain object-bottom mix-blend-multiply absolute h-full w-full"
                />
              </div>
            </div>
          </div>

          <div className="border-b border-black/5 bg-[#F8FFF9] py-2 lg:py-5">
            <div className="mx-auto container px-4 lg:px-12 2xl:px-[88px]">
              <LogoSwiper />
            </div>
          </div>
        </section>

     
    </>
  )
}

export default HeroSection;
