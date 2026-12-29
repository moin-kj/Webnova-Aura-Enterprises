"use client";

import { useEffect, useRef, useState } from "react";
import {
  FiCalendar,
  FiTrendingUp,
  FiClipboard,
  FiUsers,
} from "react-icons/fi";
import { useSiteSetting } from "../../../lib/useSiteSetting";

const stats = [
  {
    label: "Completed Projects",
    value: 100,
    suffix: "+",
    icon: FiClipboard,
  },
  {
    label: "Customer Satisfaction",
    value: 20,
    suffix: "%",
    icon: FiUsers,
  },
  {
    label: "Raised by Clients",
    value: 10,
    prefix: "$",
    suffix: "M",
    icon: FiTrendingUp,
  },
  {
    label: "Years in Business",
    value: 2,
    suffix: " yrs",
    icon: FiCalendar,
  },
];

export default function StatsSection() {
  const content = useSiteSetting("stats_content", { stats });
  const iconMap = {
    clipboard: FiClipboard,
    users: FiUsers,
    trending: FiTrendingUp,
    calendar: FiCalendar,
  };
  const items = (content.stats || stats).map((stat) => ({
    ...stat,
    icon: typeof stat.icon === "string" ? iconMap[stat.icon] : stat.icon,
  }));
  const sectionRef = useRef(null);
  const [counts, setCounts] = useState(items.map(() => 0));
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return undefined;

    let frameId;
    const duration = 1800;
    const startTime = performance.now();

    const animate = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts(
        items.map((stat) => Math.round(stat.value * eased))
      );

      if (progress < 1) frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [started]);

  return (
    <section
      ref={sectionRef}
      className="bg-[#F8FFF9] py-12 sm:py-16 lg:py-18"
      aria-label="Agency achievements"
    >
      <div className="mx-auto container px-4 lg:px-12 2xl:px-[88px]">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-[0_16px_50px_rgba(0,0,0,0.04)] sm:grid-cols-2 lg:grid-cols-4">
          {items.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <article
                key={stat.label}
                className={`flex min-h-[230px] flex-col items-center justify-center border-[#E7EEE9] px-5 py-10 text-center ${
                  index === 0
                    ? ""
                    : index === 1
                      ? "border-t sm:border-t-0 sm:border-l lg:border-l"
                      : index === 2
                        ? "border-t sm:border-t lg:border-t-0 lg:border-l"
                        : "border-t sm:border-t-0 sm:border-l lg:border-l"
                }`}
              >
                <Icon
                  aria-hidden="true"
                  className="h-[64px] w-[64px] leading-none text-black"
                  strokeWidth={1.8}
                />
                <h3 className="mt-5 text-[18px] font-medium sm:text-[20px]">
                  {stat.label}
                </h3>
                <p className="mt-4 text-[40px] font-semibold leading-none text-[#20B15A] sm:text-[46px]">
                  {stat.prefix}
                  {counts[index]}
                  {stat.suffix}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
