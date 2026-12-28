"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 20);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  const links = [
    ["Home", "#services"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Portfolio", "#portfolio"],
    ["Process & FAQ", "#process-fAQ"],

  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/40 bg-white/75 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[92px] container px-2 lg-px-12 2xl:px-22 items-center justify-between">
        <a href="#" className="text-[19px] font-extrabold tracking-tight">
          Design<span className="text-[#20B15A]">AGENCY</span>
        </a>

        <div className="hidden items-center gap-10 text-[13px] font-semibold md:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="transition-colors text-[17px] font-[500] hover:text-[#20B15A]"
            >
              {label === "Services" ? (
                <span className="flex items-center gap-2">
                  {label}
                </span>
              ) : (
                label
              )}
            </a>
          ))}
          {/* <a
            href="#login"
            className="rounded-lg border border-[#20B15A] px-5 py-3 text-black"
          >
            Login
          </a> */}
          <a
            href="#contact"
            className="rounded-2xl text-[17px] font-[500] bg-[#20B15A] px-5 py-3 text-white border border-[#20B15A] hover:bg-[#20B15A]/90 transition-colors"
          >
            Contact Us
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-black/10 md:hidden"
        >
          <span className="text-xl">{menuOpen ? "×" : "☰"}</span>
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-black/5 bg-white/95 px-6 py-5 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-4 text-sm font-semibold">
            {links.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a href="#login" className="text-[#20B15A]">Login</a>
            <a href="#register" className="rounded-lg bg-[#20B15A] px-5 py-3 text-center text-white">
              Register
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
