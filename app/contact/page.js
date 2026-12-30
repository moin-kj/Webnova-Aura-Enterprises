"use client";

import { useState } from "react";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { supabase } from "../../lib/supabase/client";
import { useSiteSetting } from "../../lib/useSiteSetting";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const content = useSiteSetting("contact_content", {
    eyebrow: "Contact Us",
    heading: "Let's build something great together",
    description: "Tell us about your project, idea or challenge. Our team will get back to you as soon as possible.",
    getInTouchHeading: "Get in touch",
    getInTouchDescription: "Use the form or contact us directly through one of the options below.",
    email: "demo@example.com",
    phone: "+92 300 0000000 (DEMO)",
    location: "Sample location - Pakistan (DEMO)",
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(false);
    setError("");
    setSubmitting(true);

    const formElement = event.currentTarget;
    const form = new FormData(formElement);

    try {
      const { error: insertError } = await supabase.from("enquiries").insert({
        name: form.get("name"),
        email: form.get("email"),
        phone: form.get("phone") || null,
        message: form.get("message"),
        status: "New",
      });

      if (insertError) {
        setError(insertError.message);
        return;
      }

      formElement.reset();
      setSubmitted(true);
    } catch (submissionError) {
      setError(
        submissionError?.message || "Unable to send your message. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white pt-[92px] text-black">
      <section className="bg-[#F8FFF9] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto container px-4 lg:px-12 2xl:px-[88px]">
          <p className="text-[18px] font-medium uppercase text-[#20B15A]">
            {content.eyebrow}
          </p>
          <h1 className="mt-3 max-w-[700px] text-[32px] font-semibold leading-[1.18] sm:text-[44px] lg:text-[40px]">
            {content.heading}
          </h1>
          <p className="mt-5 max-w-[620px] text-[16px] leading-7 text-black/60 sm:text-[18px]">
            {content.description}
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto container grid gap-10 px-4 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:px-12 2xl:px-[88px]">
          <div>
            <p className="text-[18px] font-bold">{content.getInTouchHeading}</p>
            <p className="mt-3 max-w-[360px] text-[15px] leading-7 text-black/60">
              {content.getInTouchDescription}
            </p>

            <div className="mt-8 space-y-5">
              <a
                href={`mailto:${content.email}`}
                className="flex items-center gap-4 rounded-2xl border border-black/[0.06] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#20B15A]/30 hover:shadow-lg"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#D7F5DC] text-[22px] text-[#20B15A]">
                  <FiMail />
                </span>
                <span>
                  <span className="block text-[13px] text-black/50">Email</span>
                  <span className="mt-1 block font-semibold">{content.email}</span>
                </span>
              </a>

              <a
                href={`tel:${String(content.phone).replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-4 rounded-2xl border border-black/[0.06] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#20B15A]/30 hover:shadow-lg"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#D7F5DC] text-[22px] text-[#20B15A]">
                  <FiPhone />
                </span>
                <span>
                  <span className="block text-[13px] text-black/50">Phone</span>
                  <span className="mt-1 block font-semibold">{content.phone}</span>
                </span>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-black/[0.06] p-4">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#D7F5DC] text-[22px] text-[#20B15A]">
                  <FiMapPin />
                </span>
                <span>
                  <span className="block text-[13px] text-black/50">Office</span>
                  <span className="mt-1 block font-semibold">{content.location}</span>
                </span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-[24px] border border-black/[0.06] bg-white p-5 shadow-[0_16px_50px_rgba(0,0,0,0.07)] sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-[14px] font-semibold">
                Full Name
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="mt-2 h-[52px] w-full rounded-xl border border-black/10 bg-[#FAFCFB] px-4 font-normal outline-none transition-all focus:border-[#20B15A] focus:ring-4 focus:ring-[#20B15A]/10"
                />
              </label>
              <label className="text-[14px] font-semibold">
                Email Address
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="mt-2 h-[52px] w-full rounded-xl border border-black/10 bg-[#FAFCFB] px-4 font-normal outline-none transition-all focus:border-[#20B15A] focus:ring-4 focus:ring-[#20B15A]/10"
                />
              </label>
            </div>

            <label className="mt-5 block text-[14px] font-semibold">
              Phone Number
              <input
                name="phone"
                type="tel"
                placeholder="+971"
                className="mt-2 h-[52px] w-full rounded-xl border border-black/10 bg-[#FAFCFB] px-4 font-normal outline-none transition-all focus:border-[#20B15A] focus:ring-4 focus:ring-[#20B15A]/10"
              />
            </label>

            <label className="mt-5 block text-[14px] font-semibold">
              Project Details
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell us about your project..."
                className="mt-2 w-full resize-none rounded-xl border border-black/10 bg-[#FAFCFB] px-4 py-3 font-normal outline-none transition-all focus:border-[#20B15A] focus:ring-4 focus:ring-[#20B15A]/10"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 h-[54px] w-full rounded-xl bg-[#20B15A] px-6 text-[16px] font-semibold text-white shadow-[0_10px_24px_rgba(32,177,90,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#189B4E] sm:w-auto"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>

            {submitted && (
              <p role="status" className="mt-4 text-[14px] font-medium text-[#20B15A]">
                Thank you! Your message has been received.
              </p>
            )}
            {error && (
              <p role="alert" className="mt-4 text-[14px] font-medium text-red-600">
                {error}
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}
