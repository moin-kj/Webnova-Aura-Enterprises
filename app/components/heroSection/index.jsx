import React from "react";
import LogoSwiper from "./LogoSwiper";

const HeroSection = () => {
  return (
    <>
      <section id="home" className="pb-12 bg-[#D7F5DC]">
          <div className="pt-12 md:pt-18 lg:pt-0">
            <div className="mx-auto container px-4 lg:px-12 2xl:px-[88px] items-center gap-10 pt-16 flex flex-col justify-between lg:flex-row">
              <div className="w-full lg:w-[50%] flex flex-col items-start justify-center gap-6">
                <h1 className="text-[30px] pr-12 font-bold leading-[1.15] sm:text-5xl lg:text-4xl xl:text-[54px]">
                  Increase Your Customers Loyalty and Satisfaction
                </h1>
                <p className="lg:mt-2 max-w-[470px] text-[17px] leading-7">
                  We help businesses like yours earn more customers, standout
                  from competitors, make more money
                </p>
                <a
                  href="#services"
                  className="rounded-2xl text-[17px] font-[500] bg-[#20B15A] px-5 py-3 text-white border border-[#20B15A] hover:bg-[#20B15A]/90 transition-colors"
                >
                  Get Started
                </a>
              </div>

              <div className="relative mx-auto h-[300px] lg:h-[460px] xl:h-[590px] w-full lg:w-[50%] overflow-hidden">
                <img
                  src="/hero-bg.png"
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
