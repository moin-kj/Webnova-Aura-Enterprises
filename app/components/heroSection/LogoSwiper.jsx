"use client";

import { useEffect, useState } from "react";
import { Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useSiteSetting } from "../../../lib/useSiteSetting";

const companies = [
  {
    name: "Google",
    mark: (
      <span>
        <span className="text-[#4285F4]">G</span>
        <span className="text-[#EA4335]">o</span>
        <span className="text-[#FBBC05]">o</span>
        <span className="text-[#4285F4]">g</span>
        <span className="text-[#34A853]">l</span>
        <span className="text-[#EA4335]">e</span>
      </span>
    ),
  },
  {
    name: "Trello",
    mark: <span className="mr-2 rounded-[3px] bg-[#0079BF] px-2 py-1 text-white">▦</span>,
  },
  {
    name: "monday",
    mark: (
      <span className="mr-2 flex items-end gap-1">
        <i className="block h-5 w-2 rotate-[35deg] rounded-full bg-[#FF3D57]" />
        <i className="block h-5 w-2 rotate-[35deg] rounded-full bg-[#FFCC00]" />
        <i className="block h-5 w-2 rotate-[35deg] rounded-full bg-[#00C875]" />
      </span>
    ),
  },
  {
    name: "Notion",
    mark: <span className="mr-2 rounded-sm border-2 border-black px-1 font-serif">N</span>,
  },
  {
    name: "slack",
    mark: (
      <span className="mr-2 grid grid-cols-2 gap-0.5">
        <i className="h-2 w-2 rounded-full bg-[#36C5F0]" />
        <i className="h-2 w-2 rounded-full bg-[#2EB67D]" />
        <i className="h-2 w-2 rounded-full bg-[#ECB22E]" />
        <i className="h-2 w-2 rounded-full bg-[#E01E5A]" />
      </span>
    ),
  },
  {
    name: "Dropbox",
    mark: <span className="mr-2 text-[#0061FF]">◆◆</span>,
  },
  {
    name: "Adobe",
    mark: <span className="mr-2 text-[#FA0F00]">A</span>,
  },
  {
    name: "Spotify",
    mark: <span className="mr-2 text-[#1DB954]">◉</span>,
  },
];

export default function LogoSwiper() {
  const [mounted, setMounted] = useState(false);
  const logoSetting = useSiteSetting("logo_swiper", {
    items: [
      { name: "monday", logoUrl: "", accent: "#FF3D57" },
      { name: "Notion", logoUrl: "", accent: "#000000" },
      { name: "slack", logoUrl: "", accent: "#36C5F0" },
      { name: "Dropbox", logoUrl: "", accent: "#0061FF" },
      { name: "Adobe", logoUrl: "", accent: "#FA0F00" },
    ],
  });

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="mx-auto h-12" />;
  }

  return (
    <Swiper
      modules={[Autoplay, FreeMode]}
      slidesPerView={2}
      spaceBetween={24}
      loop
      freeMode
      autoplay={{
        delay: 2200,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      breakpoints={{
        640: { slidesPerView: 3, spaceBetween: 32 },
        768: { slidesPerView: 4, spaceBetween: 40 },
        1024: { slidesPerView: 5, spaceBetween: 48 },
      }}
      className="mx-auto"
    >
      {(logoSetting.items || []).map((company, index) => (
        <SwiperSlide key={`${company.name}-${index}`}>
          <div className="flex h-16 items-center justify-center text-xl font-bold text-black/80 sm:text-2xl">
            {company.logoUrl ? (
              <img
                src={company.logoUrl}
                alt={company.name}
                className="mr-3 h-8 w-auto max-w-[70px] object-contain"
              />
            ) : (
              <span
                className="mr-2 h-7 w-7 rounded-lg"
                style={{ backgroundColor: company.accent || "#20B15A" }}
              />
            )}
            <span>{company.name}</span>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
