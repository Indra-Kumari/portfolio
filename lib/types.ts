export type Project = {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  tech_tags: string[];
  live_url: string | null;
  github_url: string | null;
  featured: boolean;
  created_at: string;
};
