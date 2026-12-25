import { site } from "./site";

/** Everything the dashboard can edit. lib/site.ts supplies the starting values. */
export type SiteContent = {
  name: string;
  role: string;
  roles: string[];
  tagline: string;
  location: string;
  email: string;
  photo: string;
  about: string;
  headings: { projects: string; skills: string; about: string; contact: string };
  stats: { value: string; label: string }[];
  learning: string[];
  experience: { role: string; company: string; period: string; points: string[] }[];
  education: { title: string; place: string; period: string }[];
  skills: { group: string; items: string[] }[];
  socials: { label: string; href: string }[];
};

export const defaultContent: SiteContent = {
  name: site.name,
  role: site.role,
  roles: site.roles,
  tagline: site.tagline,
  location: site.location,
  email: site.email,
  photo: site.photo,
  about: site.about,
  headings: {
    projects: "Things I've built",
    skills: "What I work with",
    about: "Developer mind, tester's eye",
    contact: "Let's build something great",
  },
  stats: site.stats,
  learning: site.learning,
  experience: site.experience,
  education: site.education,
  skills: site.skills.map(({ group, items }) => ({ group, items })),
  socials: site.socials,
};

type Raw = Record<string, unknown>;
const obj = (v: unknown): Raw => (v && typeof v === "object" ? (v as Raw) : {});
const str = (v: unknown, fallback = "") => (typeof v === "string" ? v.trim() : fallback);
const strings = (v: unknown, fallback: string[] = []) =>
  Array.isArray(v) ? v.map((item) => str(item)).filter(Boolean) : fallback;
const list = <T>(v: unknown, fallback: T[], map: (item: Raw) => T, keep: (item: T) => unknown) =>
  Array.isArray(v) ? v.map((item) => map(obj(item))).filter((item) => keep(item)) : fallback;

/** Turns stored or submitted data into a safe, complete SiteContent. */
export function toContent(raw: unknown): SiteContent {
  const d = obj(raw);
  const f = defaultContent;
  const h = obj(d.headings);
  const photo = str(d.photo);

  return {
    name: str(d.name) || f.name,
    role: str(d.role) || f.role,
    roles: strings(d.roles, f.roles),
    tagline: str(d.tagline, f.tagline),
    location: str(d.location, f.location),
    email: str(d.email, f.email),
    photo: /^(\/(?!\/)|https:\/\/)/.test(photo) ? photo : f.photo,
    about: str(d.about, f.about),
    headings: {
      projects: str(h.projects) || f.headings.projects,
      skills: str(h.skills) || f.headings.skills,
      about: str(h.about) || f.headings.about,
      contact: str(h.contact) || f.headings.contact,
    },
    stats: list(d.stats, f.stats, (i) => ({ value: str(i.value), label: str(i.label) }), (i) => i.value && i.label),
    learning: strings(d.learning, f.learning),
    experience: list(d.experience, f.experience, (i) => ({ role: str(i.role), company: str(i.company), period: str(i.period), points: strings(i.points) }), (i) => i.role || i.company),
    education: list(d.education, f.education, (i) => ({ title: str(i.title), place: str(i.place), period: str(i.period) }), (i) => i.title),
    skills: list(d.skills, f.skills, (i) => ({ group: str(i.group), items: strings(i.items) }), (i) => i.group),
    // Only web links, so a javascript: address can never reach the page.
    socials: list(d.socials, f.socials, (i) => ({ label: str(i.label), href: str(i.href) }), (i) => i.label && /^https?:\/\//i.test(i.href)),
  };
}
