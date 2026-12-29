"use client";

import { useState } from "react";
import { useSiteSetting } from "../../../lib/useSiteSetting";

export default function SubscribeSection() {
  const content = useSiteSetting("subscribe_content", {
    eyebrow: "Subscribe",
    heading: "Subscribe To Get The Latest News About Us",
    description: "Please Drop Your Email Below To Get Daily Update About What We Do",
    placeholder: "Enter Your Email Address",
    buttonText: "Subscribe",
  });
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("Thank you! You have been subscribed successfully.");
    setEmail("");
  };

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto container px-4 lg:px-12 2xl:px-[88px]">
        <div className="mx-auto max-w-[800px] text-center">
          <p className="text-[18px] font-medium uppercase text-[#20B15A] sm:text-[20px]">
            {content.eyebrow}
          </p>
          <h2 className="mt-3 text-[26px] font-semibold leading-[1.25] sm:text-[32px] lg:text-[48px]">
            {content.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-[520px] text-[15px] leading-7 text-black/50 sm:text-[18px]">
            {content.description}
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-3 rounded-[20px] border-0 bg-[#F5F8F6] p-4 sm:mt-10 sm:flex-row sm:items-center sm:rounded-[18px] sm:border sm:border-black/15 sm:bg-white"
          >
            <label htmlFor="subscribe-email" className="sr-only">
              Email address
            </label>
            <input
              id="subscribe-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={content.placeholder}
              className="h-[156px] py-4 lg:p-0 min-w-0 flex-1 rounded-[14px] bg-white px-5 text-[15px] outline-none ring-1 ring-black/10 transition-shadow focus:ring-2 focus:ring-[#20B15A]/50 placeholder:text-black/40 sm:h-[62px] sm:bg-transparent sm:ring-0 sm:focus:ring-0"
            />
            <button
              type="submit"
              className="h-[56px] w-full rounded-[14px] border border-[#20B15A] bg-[#20B15A] px-6 text-[16px] font-semibold text-white shadow-[0_8px_20px_rgba(32,177,90,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#189B4E] sm:w-auto sm:min-w-[150px] sm:h-[62px]"
            >
              {content.buttonText}
            </button>
          </form>

          {message && (
            <p
              role="status"
              className="mt-4 text-[14px] font-medium text-[#20B15A]"
            >
              {message}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
