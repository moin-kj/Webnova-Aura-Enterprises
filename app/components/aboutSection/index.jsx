import { FiCheckCircle } from "react-icons/fi";

const highlights = [
  "Strategy focused on measurable growth",
  "Modern, responsive and accessible design",
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white pt-12 lg:pt-24 pb-12">
      <div className="mx-auto container grid items-center gap-12 px-4 lg:grid-cols-2 lg:px-12 2xl:px-[88px]">
        <div className="relative mx-auto order-2 h-[360px] w-full max-w-[560px] sm:h-[460px] lg:order-1">
          <div className="absolute bottom-0 left-0 h-[82%] w-[82%] rounded-[24px] bg-[#D7F5DC]" />
          <div className="absolute right-0 top-0 h-[82%] w-[82%] overflow-hidden rounded-[24px]">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=85"
              alt="Creative agency team working together"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute bottom-2 right-2 grid h-[110px] p-6 w-[140px] place-items-center rounded-[20px] bg-[#20B15A] text-center text-white shadow-xl sm:h-[160px] sm:w-[160px]">
          
              <strong className="block text-[34px] leading-none sm:text-[42px]">10+</strong>
              <span className="mt-2 block text-[12px] font-medium sm:text-[14px]">
                Years of Experience
              </span>
          
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-[18px] font-medium uppercase text-[#20B15A] sm:text-[20px]">
            About Us
          </p>
          <h2 className="mt-3 max-w-[620px] text-[26px] font-semibold leading-[1.25] sm:text-[32px] lg:text-[30px]">
            We help brands grow with purpose
          </h2>
          <p className="mt-3 md:mt-6 max-w-[570px] text-[17px] leading-8 text-black/70">
            We are a digital agency focused on helping businesses grow through
            strategy, design, and development. We turn ideas into clear digital
            experiences that customers remember.
          </p>

          <ul className="mt-3 md:mt-8 space-y-4">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-3 text-[16px] font-medium">
                <FiCheckCircle
                  aria-hidden="true"
                  className="shrink-0 text-[24px] text-[#20B15A]"
                  strokeWidth={2}
                />
                {highlight}
              </li>
            ))}
          </ul>

          <a
            href="#portfolio"
            className="mt-9 inline-flex bg-[#20B15A] rounded-2xl border border-[#20B15A] hover:bg-[#20B15A]/90 px-7 py-3 lg:py-4 text-[17px] font-medium text-white transition-colors"
          >
            Explore Our Work
          </a>
        </div>
      </div>
    </section>
  );
}
