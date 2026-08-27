import type { SanityImageSource } from "@sanity/image-url";

export type ProjectCategory = "saas" | "landing" | "agency" | "ecommerce";
export type BlogCategory = "Design" | "Dev" | "Freelance";

export interface ProjectFrontmatter {
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  tags: string[];
  year: string;
  image: SanityImageSource | string;
  gallery?: (SanityImageSource | string)[];
  summary: string;
  client?: string;
  role?: string;
  timeline?: string;
  deliverables?: string[];
}

export interface Project extends ProjectFrontmatter {
  slug: string;
  hasFullCaseStudy: boolean;
}

export interface BlogFrontmatter {
  title: string;
  category: BlogCategory;
  date: string;
  excerpt: string;
  image: string;
  readTime: string;
}

export interface BlogPost extends BlogFrontmatter {
  slug: string;
}
