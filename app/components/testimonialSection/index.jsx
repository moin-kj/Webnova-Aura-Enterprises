"use client";

import { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useSiteSetting } from "../../../lib/useSiteSetting";

const testimonials = [
  {
    message:
      "Thank you for your service. I am very pleased with the result. I have seen exponential growth in my business and it is all thanks to your amazing service.",
    name: "Emily Stones",
    role: "CEO, Marketing Guru",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=85",
  },
  {
    message:
      "The team understood our goals quickly and delivered a polished experience. Communication was clear, professional and consistent from start to finish.",
    name: "Daniel Lewis",
    role: "Founder, BrightWorks",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=85",
  },
  {
    message:
      "Their redesign gave our brand a fresh identity and made our website much easier for customers to use. The results exceeded our expectations.",
    name: "Sophia Carter",
    role: "Director, Studio North",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=85",
  },
  {
    message:
      "A responsive, reliable team that delivered excellent work on time. We would confidently recommend them to any business needing digital support.",
    name: "Michael Brown",
    role: "Owner, Local Market",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=85",
  },
];

export default function TestimonialSection() {
  const swiperRef = useRef(null);
  const content = useSiteSetting("testimonials_content", {
    eyebrow: "Testimonials",
    heading: "See What Our Customer Say About Us",
    testimonials,
  });
  const items = content.testimonials || testimonials;

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-18">
      <div className="mx-auto container px-4 lg:px-12 2xl:px-[88px]">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[18px] font-medium uppercase text-[#20B15A] sm:text-[20px]">
              {content.eyebrow}
            </p>
            <h2 className="mt-3 max-w-[520px] text-[26px] font-semibold leading-[1.25] sm:text-[32px] lg:text-[30px]">
              {content.heading}
            </h2>
          </div>

          <div className="hidden shrink-0 gap-4 sm:flex">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              className="grid h-[78px] w-[78px] place-items-center rounded-full border border-black/70 bg-white text-[38px] transition-colors hover:border-[#20B15A] hover:text-[#20B15A]"
              aria-label="Previous testimonial"
            >
              <FiChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              className="grid h-[78px] w-[78px] place-items-center rounded-full bg-[#D7F5DC] text-[38px] transition-colors hover:bg-[#20B15A] hover:text-white"
              aria-label="Next testimonial"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          slidesPerView={1.08}
          spaceBetween={16}
          loop
          grabCursor
          breakpoints={{
            640: { slidesPerView: 1.25, spaceBetween: 24 },
            768: { slidesPerView: 1.8, spaceBetween: 28 },
            1024: { slidesPerView: 2.25, spaceBetween: 30 },
            1280: { slidesPerView: 2.6, spaceBetween: 32 },
          }}
          className="mt-8 sm:mt-10 lg:mt-14"
        >
          {items.map((testimonial) => (
            <SwiperSlide key={testimonial.name} className="p-1">
              <article className="flex min-h-[280px] flex-col justify-between rounded-[24px] border border-black/[0.04] px-7 py-8 shadow-sm sm:min-h-[300px] sm:px-10 sm:py-10">
                <p className="max-w-[380px] text-[17px] leading-7 sm:text-[18px]">
                  {testimonial.message}
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="h-[64px] w-[64px] rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-[20px] font-bold">
                      {testimonial.name}
                    </h3>
                    <p className="mt-1 text-[16px] text-black/70">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mt-8 flex justify-center gap-4 sm:hidden">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            className="grid h-[54px] w-[54px] place-items-center rounded-full border border-black/70 text-[28px]"
            aria-label="Previous testimonial"
          >
            <FiChevronLeft />
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            className="grid h-[54px] w-[54px] place-items-center rounded-full bg-[#D7F5DC] text-[28px]"
            aria-label="Next testimonial"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
