"use client";

import { useState } from "react";
import { FiChevronDown, FiGlobe, FiPenTool, FiSend } from "react-icons/fi";
import { useSiteSetting } from "../../../lib/useSiteSetting";

const processSteps = [
  {
    title: "Discover",
    text: "We learn about your business, audience and goals.",
    icon: FiGlobe,
  },
  {
    title: "Design",
    text: "We create a clear, modern and responsive experience.",
    icon: FiPenTool,
  },
  {
    title: "Launch",
    text: "We develop, test and launch your finished solution.",
    icon: FiSend,
  },
];

const faqs = [
  {
    question: "How long does a project take?",
    answer:
      "Most projects take between two and six weeks, depending on the size, features and available content.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes. We offer maintenance, updates, backups and ongoing improvements after launch.",
  },
  {
    question: "Can you redesign an existing website?",
    answer:
      "Absolutely. We can refresh the design, improve responsiveness and update content or functionality.",
  },
];

export default function ProcessFaqSection() {
  const [openFaq, setOpenFaq] = useState(0);
  const content = useSiteSetting("process_content", {
    processEyebrow: "Our Process",
    processHeading: "A simple process built for better results",
    faqEyebrow: "FAQ",
    faqHeading: "Frequently asked questions",
    steps: processSteps.map(({ title, text }) => ({ title, text })),
    faqs,
  });
  const steps = content.steps || processSteps;
  const questions = content.faqs || faqs;
  const stepIcons = [FiGlobe, FiPenTool, FiSend];

  return (
    <section
      id="process-faq"
      className="bg-[#F8FFF9] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto container px-4 lg:px-12 2xl:px-[88px]">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-[18px] font-medium uppercase text-[#20B15A]">
              {content.processEyebrow}
            </p>
            <h2 className="mt-3 max-w-[520px] text-[26px] font-semibold leading-[1.25] sm:text-[32px] lg:text-[30px]">
              {content.processHeading}
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {steps.map((step, index) => {
                const Icon = step.icon ? processSteps[index]?.icon : stepIcons[index] || FiGlobe;

                return (
                  <article
                    key={step.title}
                    className="flex items-center gap-4 rounded-2xl border border-black/[0.05] bg-white p-5 shadow-[0_10px_30px_rgba(0,0,0,0.04)]"
                  >
                    <div className="grid h-[56px] w-[56px] shrink-0 place-items-center rounded-2xl bg-[#D7F5DC] text-[26px] text-[#20B15A]">
                      <Icon strokeWidth={1.8} />
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold text-[#20B15A]">
                        0{index + 1}
                      </p>
                      <h3 className="mt-1 text-[18px] font-bold">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-5 text-black/60">
                        {step.text}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-[18px] font-medium uppercase text-[#20B15A] sm:text-[20px]">
              {content.faqEyebrow}
            </p>
            <h2 className="mt-3 text-[26px] font-semibold leading-[1.25] sm:text-[32px] lg:text-[30px]">
              {content.faqHeading}
            </h2>

            <div className="mt-8 space-y-3">
              {questions.map((faq, index) => {
                const isOpen = openFaq === index;

                return (
                  <article
                    key={faq.question}
                    className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-[16px] font-semibold sm:px-6"
                    >
                      {faq.question}
                      <FiChevronDown
                        className={`shrink-0 text-[20px] transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#20B15A]" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-[14px] leading-7 text-black/60 sm:px-6">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
