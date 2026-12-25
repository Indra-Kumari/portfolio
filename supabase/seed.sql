-- Optional: run once after schema.sql to add your CV projects.
insert into public.projects (title, description, image_url, tech_tags, live_url, featured, created_at)
select * from (values
  ('Siteflows Manager', 'Multilingual management dashboard with secure login and server-side rendering for fast, SEO-friendly pages.', '/projects/siteflows.svg', array['Next.js', 'B2B SaaS', 'SSR', 'Multilingual'], 'https://manager.siteflows.ai'::text, true, '2026-12-01T00:00:00Z'::timestamptz),
  ('Nortra.ai', 'Responsive, performance-focused user interface for an AI-focused web platform.', '/projects/nortra.svg', array['Next.js', 'AI Platform', 'Responsive'], 'https://nortra.ai'::text, false, '2026-11-01T00:00:00Z'::timestamptz),
  ('SentinelKids', 'Dual-app parental control with real-time location, screen-time management and content filtering.', '/projects/sentinelkids.svg', array['React Native', 'Mobile', 'Real-time'], null::text, false, '2026-10-01T00:00:00Z'::timestamptz),
  ('RoosBrothers', 'Android shopping app with product discovery, cart management and checkout.', '/projects/roosbrothers.svg', array['React Native', 'E-commerce'], null::text, false, '2026-09-01T00:00:00Z'::timestamptz),
  ('Bold Wellness', 'Responsive storefront with product listings, filtering and a cart-to-checkout flow.', '/projects/boldwellness.svg', array['React.js', 'E-commerce'], 'https://boldwellness.us'::text, false, '2026-08-01T00:00:00Z'::timestamptz),
  ('Event Management', 'Event creation, attendee registration and automated e-ticket generation.', '/projects/events.svg', array['React.js', 'E-ticketing'], null::text, false, '2026-07-01T00:00:00Z'::timestamptz)
) as v
where not exists (select 1 from public.projects);
