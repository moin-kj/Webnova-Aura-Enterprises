insert into public.site_settings (key, value)
select
  'seo_' || page_key,
  jsonb_build_object(
    'title', title,
    'description', description,
    'socialTitle', social_title,
    'socialDescription', social_description,
    'socialImage', '/hero-bg.png',
    'canonicalPath', canonical_path,
    'index', true
  )
from (
  values
    ('home', 'Webnova Aura Enterprises | Web Design Agency', 'Explore Webnova Aura Enterprises digital agency services, demo portfolio concepts and web development solutions.', 'Webnova Aura Enterprises', 'Professional web design, business websites and digital agency services.', '/'),
    ('about', 'About Us | Webnova Aura Enterprises', 'Learn about Webnova Aura Enterprises, its intended services and modern digital project approach.', 'About Webnova Aura Enterprises', 'Learn how our agency approaches digital strategy, design and development.', '/about'),
    ('services', 'Services | Webnova Aura Enterprises', 'Explore business websites, landing pages, e-commerce setup and website maintenance services.', 'Webnova Aura Enterprises Services', 'Business websites, landing pages, e-commerce and maintenance.', '/services'),
    ('portfolio', 'Portfolio | Webnova Aura Enterprises', 'View fictional Webnova Aura Enterprises portfolio concepts clearly labelled as demos.', 'Webnova Aura Enterprises Portfolio', 'Browse clearly labelled fictional portfolio concepts.', '/portfolio'),
    ('process-faq', 'Process & FAQ | Webnova Aura Enterprises', 'Learn about the project process and frequently asked website development questions.', 'Process and FAQ', 'Project process, timelines, revisions and support information.', '/process-faq'),
    ('contact', 'Contact Us | Webnova Aura Enterprises', 'Contact Webnova Aura Enterprises using the demo enquiry form and sample contact details.', 'Contact Webnova Aura Enterprises', 'Submit a demo enquiry to the agency dashboard.', '/contact'),
    ('privacy-policy', 'Privacy Policy | Webnova Aura Enterprises', 'Read the demo privacy policy for Webnova Aura Enterprises contact enquiries.', 'Privacy Policy', 'Demo privacy information for this website.', '/privacy-policy'),
    ('terms-of-service', 'Terms of Service | Webnova Aura Enterprises', 'Read the demo terms of service for Webnova Aura Enterprises.', 'Terms of Service', 'Demo terms for this agency website.', '/terms-of-service')
) as seo(page_key, title, description, social_title, social_description, canonical_path)
on conflict (key) do nothing;
