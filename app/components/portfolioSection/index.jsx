"use client";

import { useSiteSetting } from "../../../lib/useSiteSetting";
import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase/client";

const projects = [
  {
    title: "Digital Marketing Agency Website",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Digital Marketing Agency Website",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Digital Marketing Agency Website",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Digital Marketing Agency Website",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
  },
];

export default function PortfolioSection() {
  const [databaseProjects, setDatabaseProjects] = useState(null);
  const content = useSiteSetting("portfolio_content", {
    eyebrow: "Our Portfolio",
    heading: "We provide the Perfect Solution to your business growth",
    projects,
  });
  useEffect(() => {
    const loadProjects = async () => {
      const { data } = await supabase
        .from("portfolio")
        .select("title,description,image_url,demo_label")
        .eq("active", true)
        .order("sort_order", { ascending: true });
      if (data) {
        setDatabaseProjects(
          data.map((project) => ({
            title: project.title,
            description: project.description,
            image: project.image_url,
            demoLabel: project.demo_label,
          }))
        );
      }
    };
    loadProjects();
  }, []);

  const items = databaseProjects || content.projects || projects;
  return (
    <section id="portfolio" className="bg-white py-12 sm:py-16 lg:py-18">
      <div className="mx-auto container px-4 lg:px-12 2xl:px-[88px]">
        <p className="text-[18px] font-medium uppercase text-[#20B15A] sm:text-[20px]">
          {content.eyebrow}
        </p>
        <h2 className="mt-3 max-w-[620px] text-[26px] font-semibold leading-[1.25] sm:text-[32px] lg:text-[30px]">
          {content.heading}
        </h2>

        <div className="mt-8 grid gap-x-8 gap-y-8 md:grid-cols-2 lg:mt-12 lg:gap-y-12">
          {items.map((project, index) => (
            <article
              key={`${project.title}-${index}`}
              className="group min-w-0"
            >
              {project.demoLabel && (
                <p className="mt-4 text-[11px] font-bold uppercase text-[#20B15A]">
                  {project.demoLabel}
                </p>
              )}
              <div className="h-[230px] overflow-hidden rounded-t-[24px] bg-white sm:h-[280px] lg:h-[330px]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-5 text-[20px] font-semibold sm:text-[22px]">
                {project.title}
              </h3>
              <p className="mt-3 max-w-[520px] text-[13px] leading-6 text-black/70 sm:text-[15px]">
                {project.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
