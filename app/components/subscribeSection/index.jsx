"use client";

import { useState } from "react";

export default function SubscribeSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage(`Thank you! Updates will be sent to ${email}`);
  };

  return (
    <section className="bg-white pt-16 pb-28">
      <div className="mx-auto container px-4 lg:px-12 2xl:px-[88px]">
        <div className="mx-auto max-w-[800px] text-center">
          <p className="text-[18px] font-medium uppercase text-[#20B15A] sm:text-[20px]">
            Subscribe
          </p>
          <h2 className="mt-5 text-[34px] font-semibold leading-[1.25] sm:text-[46px] lg:text-[48px]">
            Subscribe To Get The Latest
            <br className="hidden sm:block" /> News About Us
          </h2>
          <p className="mt-5 text-[16px] leading-7 text-black/50 sm:text-[18px]">
            Please Drop Your Email Below To Get Daily Update About What We Do
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-10 flex flex-col rounded-[18px] border border-black/70 p-1.5 sm:flex-row"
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
              placeholder="Enter Your Email Address"
              className="h-[58px] min-w-0 flex-1 rounded-[14px] px-5 text-[16px] outline-none placeholder:text-black/40 sm:h-[62px]"
            />
            <button
              type="submit"
            className="rounded-2xl text-[17px] font-[500] bg-[#20B15A] px-5 py-3 text-white border border-[#20B15A] hover:bg-[#20B15A]/90 transition-colors"

            >
              Subscribe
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
