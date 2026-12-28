export default function Footer() {
  const quickLinks = ["Services", "Portfolio", "About Us", "Contact Us"];

  return (
    <footer id="contact" className="bg-[#20B15A] text-black">
      <div className="mx-auto max-w-[1440px] px-6 py-14 lg:px-20">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <h2 className="text-[30px] font-extrabold tracking-tight">WEB LOGO</h2>
            <p className="mt-5 max-w-[270px] text-[13px] leading-6">
              Some footer text about the Agency. Just a little description to
              help people understand us better
            </p>
            <div className="mt-7 flex items-center gap-4">
              {[
                ["F", "https://facebook.com"],
                ["X", "https://x.com"],
                ["in", "https://linkedin.com"],
                ["◎", "https://instagram.com"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white text-sm font-bold"
                  aria-label={label}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Quick Links</h3>
            <ul className="mt-5 space-y-4 text-[13px]">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replaceAll(" ", "-")}`} className="hover:underline">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">Address</h3>
            <address className="mt-5 not-italic text-[13px] leading-6">
              Design Agency Head Office.
              <br />
              Airport Road
              <br />
              United Arab Emirates
            </address>
          </div>
        </div>

        <p className="mt-16 text-[13px]">Copyright Design Agency 2022</p>
      </div>
    </footer>
  );
}
