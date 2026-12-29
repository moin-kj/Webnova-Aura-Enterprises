"use client";

import React from "react";
import { FiGlobe, FiShoppingCart, FiTool } from "react-icons/fi";
import { useSiteSetting } from "../../../lib/useSiteSetting";
import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase/client";

const services = [
  {
    title: "Business websites",
    description: "Page plan, responsive design, core pages, contact form and basic SEO setup.",
    icon: FiGlobe,
  },
  {
    title: "E-commerce setup",
    description: "We help you set up and optimize your online store for maximum sales and customer satisfaction.",
    icon: FiShoppingCart,
  },
  {
    title: "Redesign and maintenance",
    description: "Refresh layouts, update website content, fix issues and provide regular backups and reliable maintenance.",
    icon: FiTool,
  },
];

const WhatWeDo = () => {
  const [databaseServices, setDatabaseServices] = useState(null);
  const content = useSiteSetting("services_content", {
    eyebrow: "What We Do",
    heading: "We provide the Perfect Solution to your business growth",
    services,
  });
  const iconMap = { globe: FiGlobe, cart: FiShoppingCart, tool: FiTool };

  useEffect(() => {
    const loadServices = async () => {
      const { data } = await supabase
        .from("services")
        .select("title,description,icon")
        .eq("active", true)
        .order("sort_order", { ascending: true });
      if (data) setDatabaseServices(data);
    };
    loadServices();
  }, []);

  const items = databaseServices || content.services || services;
  return (
    <section id="services" className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto container px-4 lg:px-12 2xl:px-[88px]">
        <p className="text-[18px] font-medium uppercase text-[#20B15A] sm:text-[20px]">
          {content.eyebrow}
        </p>
        <h2 className="mt-3 max-w-[620px] text-[26px] font-semibold leading-[1.25] sm:text-[32px] lg:text-[30px]">
          {content.heading}
        </h2>

        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-12">
          {items.map((service, index) => {
            const Icon = typeof service.icon === "string" ? iconMap[service.icon] : service.icon;

            return (
              <article
                key={service.title}
                className={`group flex flex-col rounded-2xl border border-black/[0.04] p-8 transition-shadow duration-300 hover:shadow-[0_10px_40px_rgba(0,0,0,0.12)] ${
                  index === 2 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="grid h-[100px] w-[100px] place-items-center rounded-[24px] bg-[#D7F5DC] text-[46px]">
                  <Icon aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-[26px] font-semibold sm:text-[24px]">
                  {service.title}
                </h3>
                <p className="mt-4 max-w-[310px] line-clamp-3 min-h-[84px] text-[17px] leading-7">
                  {service.description}
                </p>
                <a
                  href="#"
                  className="mt-10 flex w-fit items-center gap-4 rounded-xl px-6 py-4 text-[18px] font-medium transition-colors group-hover:bg-[#D7F5DC]"
                >
                  Learn More
                  <span className="text-[24px]" aria-hidden="true">
                    →
                  </span>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
