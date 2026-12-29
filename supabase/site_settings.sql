create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

drop policy if exists "Anyone can read public site settings" on public.site_settings;
create policy "Anyone can read public site settings"
on public.site_settings
for select
to anon, authenticated
using (true);

drop policy if exists "Owners can manage site settings" on public.site_settings;
create policy "Owners can manage site settings"
on public.site_settings
for all
to authenticated
using (public.is_owner())
with check (public.is_owner());

insert into public.site_settings (key, value)
values
  (
    'header',
    '{
      "brandName":"Webnova",
      "brandAccent":"Aura",
      "navLinks":[
        {"label":"Home","href":"/"},
        {"label":"About","href":"/about"},
        {"label":"Services","href":"/services"},
        {"label":"Portfolio","href":"/portfolio"},
        {"label":"Process & FAQ","href":"/process-faq"}
      ],
      "ctaText":"Contact Us",
      "ctaHref":"/contact"
    }'::jsonb
  ),
  (
    'footer',
    '{
      "brandName":"Design",
      "brandAccent":"AGENCY",
      "description":"We help ambitious businesses grow with thoughtful strategy, modern design and reliable digital experiences.",
      "email":"hello@designagency.com",
      "location":"Design Agency Head Office\nAirport Road, United Arab Emirates",
      "copyright":"Copyright 2026 Design Agency",
      "quickLinks":[
        {"label":"Home","href":"/"},
        {"label":"About Us","href":"/about"},
        {"label":"Services","href":"/services"},
        {"label":"Portfolio","href":"/portfolio"},
        {"label":"Process & FAQ","href":"/process-faq"}
      ],
      "socialLinks":{
        "facebook":"https://facebook.com",
        "x":"https://x.com",
        "linkedin":"https://linkedin.com",
        "instagram":"https://instagram.com"
      }
    }'::jsonb
  ),
  (
    'hero',
    '{
      "ctaText":"Get Started",
      "ctaHref":"#services"
    }'::jsonb
  )
on conflict (key) do nothing;

insert into public.site_settings (key, value)
values
  ('hero_content', '{
    "heading":"Increase Your Customers Loyalty and Satisfaction",
    "description":"We help businesses like yours earn more customers, stand out from competitors and make more money",
    "ctaText":"Get Started",
    "ctaHref":"#services",
    "image":"/hero-bg.png"
  }'::jsonb),
  ('about_content', '{
    "eyebrow":"About Us",
    "heading":"We help brands grow with purpose",
    "description":"We are a digital agency focused on helping businesses grow through strategy, design, and development. We turn ideas into clear digital experiences that customers remember.",
    "image":"https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=85",
    "badge":"10+",
    "badgeText":"Years of Experience",
    "highlights":["Strategy focused on measurable growth","Modern, responsive and accessible design"],
    "ctaText":"Explore Our Work",
    "ctaHref":"#portfolio"
  }'::jsonb),
  ('services_content', '{
    "eyebrow":"What We Do",
    "heading":"We provide the Perfect Solution to your business growth",
    "services":[
      {"title":"Business websites","description":"Page plan, responsive design, core pages, contact form and basic SEO setup.","icon":"globe"},
      {"title":"E-commerce setup","description":"We help you set up and optimize your online store for maximum sales and customer satisfaction.","icon":"cart"},
      {"title":"Redesign and maintenance","description":"Refresh layouts, update website content, fix issues and provide regular backups and reliable maintenance.","icon":"tool"}
    ]
  }'::jsonb),
  ('stats_content', '{
    "stats":[
      {"label":"Completed Projects","value":100,"prefix":"","suffix":"+","icon":"clipboard"},
      {"label":"Customer Satisfaction","value":20,"prefix":"","suffix":"%","icon":"users"},
      {"label":"Raised by Clients","value":10,"prefix":"$","suffix":"M","icon":"trending"},
      {"label":"Years in Business","value":2,"prefix":"","suffix":" yrs","icon":"calendar"}
    ]
  }'::jsonb),
  ('portfolio_content', '{
    "eyebrow":"Our Portfolio",
    "heading":"We provide the Perfect Solution to your business growth",
    "projects":[
      {"title":"Digital Marketing Agency Website","description":"A fictional marketing agency concept built for a clear and responsive customer experience.","image":"https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85","demoLabel":"Demo Concept - Not a Client Project"},
      {"title":"Digital Marketing Agency Website","description":"A fictional marketing agency concept built for a clear and responsive customer experience.","image":"https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=85","demoLabel":"Demo Concept - Not a Client Project"},
      {"title":"Digital Marketing Agency Website","description":"A fictional marketing agency concept built for a clear and responsive customer experience.","image":"https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=85","demoLabel":"Demo Concept - Not a Client Project"},
      {"title":"Digital Marketing Agency Website","description":"A fictional marketing agency concept built for a clear and responsive customer experience.","image":"https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85","demoLabel":"Demo Concept - Not a Client Project"}
    ]
  }'::jsonb),
  ('testimonials_content', '{
    "eyebrow":"Testimonials",
    "heading":"See What Our Customer Say About Us",
    "testimonials":[
      {"message":"Thank you for your service. I am very pleased with the result.","name":"Emily Stones","role":"CEO, Marketing Guru","image":"https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=85"},
      {"message":"The team understood our goals and delivered a polished experience.","name":"Daniel Lewis","role":"Founder, BrightWorks","image":"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=85"}
    ]
  }'::jsonb),
  ('subscribe_content', '{
    "eyebrow":"Subscribe",
    "heading":"Subscribe To Get The Latest News About Us",
    "description":"Please drop your email below to get daily updates about what we do.",
    "placeholder":"Enter Your Email Address",
    "buttonText":"Subscribe"
  }'::jsonb),
  ('process_content', '{
    "processEyebrow":"Our Process",
    "processHeading":"A simple process built for better results",
    "faqEyebrow":"FAQ",
    "faqHeading":"Frequently asked questions",
    "steps":[
      {"title":"Discover","text":"We learn about your business, audience and goals."},
      {"title":"Design","text":"We create a clear, modern and responsive experience."},
      {"title":"Launch","text":"We develop, test and launch your finished solution."}
    ],
    "faqs":[
      {"question":"How long does a project take?","answer":"Most projects take between two and six weeks, depending on the size, features and available content."},
      {"question":"Do you provide ongoing support?","answer":"Yes. We offer maintenance, updates, backups and ongoing improvements after launch."}
    ]
  }'::jsonb),
  ('contact_content', '{
    "eyebrow":"Contact Us",
    "heading":"Let''s build something great together",
    "description":"Tell us about your project, idea or challenge. Our team will get back to you as soon as possible.",
    "getInTouchHeading":"Get in touch",
    "getInTouchDescription":"Use the form or contact us directly through one of the options below.",
    "email":"demo@example.com",
    "phone":"+92 300 0000000 (DEMO)",
    "location":"Sample location - Pakistan (DEMO)"
  }'::jsonb),
  ('about_page_content', '{
    "eyebrow":"About Us",
    "heading":"Strategy, design and development for growing businesses",
    "description":"Learn how Webnova Aura Enterprises approaches practical, accessible digital projects."
  }'::jsonb),
  ('services_page_content', '{
    "eyebrow":"Our Services",
    "heading":"Digital services built for growth",
    "description":"Explore our website, e-commerce and maintenance services."
  }'::jsonb),
  ('portfolio_page_content', '{
    "eyebrow":"Our Portfolio",
    "heading":"Explore fictional agency concepts",
    "description":"Selected demonstration concepts clearly identified as not being real client projects."
  }'::jsonb),
  ('process_page_content', '{
    "eyebrow":"Process & FAQ",
    "heading":"A clear, practical way to work together",
    "description":"Learn how projects move from discovery to launch and find answers to common questions."
  }'::jsonb),
  ('privacy_content', '{
    "eyebrow":"Legal",
    "heading":"Privacy Policy",
    "updated":"Demo privacy policy",
    "sections":[
      {"title":"Information collected","body":"This demo website may collect the name, email, phone number and message submitted through the contact form."},
      {"title":"How information is used","body":"Submitted information is used for demonstration and is visible only to authorized dashboard users."}
    ]
  }'::jsonb),
  ('terms_content', '{
    "eyebrow":"Legal",
    "heading":"Terms of Service",
    "updated":"Demo terms",
    "sections":[
      {"title":"Demo website","body":"This website is a demonstration for Webnova Aura Enterprises. Contact details and portfolio concepts may be fictional."},
      {"title":"Use of services","body":"Website visitors should not treat demo content as real client work, credentials or a live commercial offer."}
    ]
  }'::jsonb),
  ('logo_swiper', '{
    "items":[
      {"name":"monday","logoUrl":"","accent":"#FF3D57"},
      {"name":"Notion","logoUrl":"","accent":"#000000"},
      {"name":"slack","logoUrl":"","accent":"#36C5F0"},
      {"name":"Dropbox","logoUrl":"","accent":"#0061FF"},
      {"name":"Adobe","logoUrl":"","accent":"#FA0F00"}
    ]
  }'::jsonb)
on conflict (key) do nothing;
