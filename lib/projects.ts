import { client } from "@/sanity/lib/client";
import { ALL_PROJECTS_QUERY, PROJECT_BY_SLUG_QUERY } from "@/sanity/lib/queries";
import type { Project } from "@/types/content";

function hasFullCaseStudy(body?: string | null): boolean {
  const content = (body ?? "").trim();
  return content.length > 50 && !content.toLowerCase().includes("coming soon");
}

export async function getAllProjects(): Promise<Project[]> {
  const projects = await client.fetch(ALL_PROJECTS_QUERY);

  return projects.map(({ body, ...fm }: { body?: string | null } & Project) => ({
    ...fm,
    hasFullCaseStudy: hasFullCaseStudy(body),
  }));
}

export async function getProjectBySlug(
  slug: string
): Promise<{ project: Project; content: string } | null> {
  const result = await client.fetch(PROJECT_BY_SLUG_QUERY, { slug });
  if (!result) return null;

  const { body, ...fm } = result;

  return {
    project: { ...fm, hasFullCaseStudy: hasFullCaseStudy(body) },
    content: body ?? "",
  };
}
