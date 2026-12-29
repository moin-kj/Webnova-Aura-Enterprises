import { FiArrowUpRight, FiMail, FiMapPin } from "react-icons/fi";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { defaultFooterSettings } from "../../../lib/siteSettings";
import Link from "next/link";

export default function Footer({ settings }) {
  const footer = {
    ...defaultFooterSettings,
    ...settings,
    quickLinks: settings?.quickLinks || defaultFooterSettings.quickLinks,
    socialLinks: {
      ...defaultFooterSettings.socialLinks,
      ...settings?.socialLinks,
    },
  };

  const socialLinks = [
    { label: "Facebook", href: footer.socialLinks.facebook, icon: FaFacebookF },
    { label: "X", href: footer.socialLinks.x, icon: FaXTwitter },
    { label: "LinkedIn", href: footer.socialLinks.linkedin, icon: FaLinkedinIn },
    { label: "Instagram", href: footer.socialLinks.instagram, icon: FaInstagram },
  ];

  return (
    <footer id="contact" className="relative overflow-hidden bg-[#20B15A] text-black">
      <div className="absolute -right-28 -top-28 h-80 w-80 rounded-full border-[48px] border-white/10" />
      <div className="absolute -bottom-32 left-[42%] h-64 w-64 rounded-full bg-black/[0.035]" />

      <div className="relative mx-auto container px-4 py-12 sm:py-16 lg:px-12 2xl:px-[88px] lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1fr]">
          <div>
            <a href="#" className="text-[24px] font-extrabold tracking-tight">
              {footer.brandName}<span className="text-white">{footer.brandAccent}</span>
            </a>
            <p className="mt-6 max-w-[360px] text-[15px] leading-7 text-black/75">
              {footer.description}
            </p>

            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-black/15 bg-white/10 text-[17px] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[18px] font-bold">Quick Links</h3>
            <ul className="mt-6 space-y-4">
              {footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex w-fit items-center gap-2 text-[15px] font-medium transition-all duration-300 hover:translate-x-1"
                  >
                    {link.label}
                    <FiArrowUpRight className="opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[18px] font-bold">Contact</h3>
            <div className="mt-6 space-y-5 text-[15px]">
              <Link
                href={`mailto:${footer.email}`}
                className="flex items-start gap-3 transition-opacity hover:opacity-70"
              >
                <FiMail className="mt-1 shrink-0 text-[20px]" />
                <span>{footer.email}</span>
              </Link>
              <address className="flex items-start gap-3 not-italic">
                <FiMapPin className="mt-1 shrink-0 text-[20px]" />
                <span className="whitespace-pre-line">
                  {footer.location}
                </span>
              </address>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-black/15 pt-7 text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="transition-opacity hover:opacity-60">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="transition-opacity hover:opacity-60">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
