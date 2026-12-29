"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { defaultHeaderSettings } from "../../../lib/siteSettings";

export default function Header({ settings }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);

  const closeMenu = () => {
    if (!menuOpen || menuClosing) return;
    setMenuClosing(true);
    window.setTimeout(() => {
      setMenuOpen(false);
      setMenuClosing(false);
    }, 280);
  };

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 20);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const header = {
    ...defaultHeaderSettings,
    ...settings,
    navLinks: settings?.navLinks || defaultHeaderSettings.navLinks,
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/40 bg-white/75 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[92px] container px-4 lg:px-12 2xl:px-22 items-center justify-between">
        <Link href="/" className="text-[19px] font-extrabold tracking-tight">
          {header.brandName}<span className="text-[#20B15A]">{header.brandAccent}</span>
        </Link>

        <div className="hidden items-center gap-10 text-[13px] font-semibold lg:flex">
          {header.navLinks.map(({ label, href }) => (
            <Link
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
            </Link>
          ))}
      
          <Link
            href={header.ctaHref}
            className="rounded-2xl text-[17px] font-[500] bg-[#20B15A] px-5 py-3 text-white border border-[#20B15A] hover:bg-[#20B15A]/90 transition-colors"
          >
            {header.ctaText}
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
          className="relative grid h-12 w-12 place-items-center overflow-hidden rounded-full border border-black/10 bg-white/70 shadow-sm backdrop-blur-md transition-colors hover:border-[#20B15A]/40 lg:hidden"
        >
          <span className="relative h-5 w-6">
            <span
              className={`absolute left-0 top-1 h-[2px] w-6 rounded-full bg-black transition-all duration-300 ${
                menuOpen ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[9px] h-[2px] w-6 rounded-full bg-black transition-all duration-300 ${
                menuOpen ? "scale-x-0 opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[16px] h-[2px] w-6 rounded-full bg-black transition-all duration-300 ${
                menuOpen ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {menuOpen && (
        <div
          className="fixed left-0 right-0 top-[92px] h-[calc(100dvh-92px)] overflow-y-auto bg-[#F8FFF9]/98 px-5 pb-8 pt-5 shadow-[0_20px_40px_rgba(0,0,0,0.10)] backdrop-blur-2xl lg:hidden"
          style={{
            animation: menuClosing
              ? "menuFadeOut .28s cubic-bezier(.4,0,.2,1) both"
              : "menuFade .32s cubic-bezier(.22,1,.36,1) both",
          }}
        >
          <div className="mx-auto flex h-full w-full max-w-[1200px] flex-col gap-1">
            {header.navLinks.map(({ label, href }, index) => (
              <Link
                key={label}
                href={href}
                onClick={closeMenu}
                style={{ animationDelay: `${index * 45}ms` }}
                className="animate-[menuLink_.35s_ease-out_both] rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors hover:bg-[#D7F5DC]"
              >
                {label}
              </Link>
            ))}
            <Link
              href={header.ctaHref}
              onClick={closeMenu}
              className="mt-2 rounded-xl bg-[#20B15A] px-5 py-3 text-center text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(32,177,90,0.20)] transition-colors hover:bg-[#189B4E]"
            >
              {header.ctaText}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
