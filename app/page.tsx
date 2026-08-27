import { getAllProjects } from "@/lib/projects";
import { HomePage } from "@/components/home-page";

// Revalidate every 60s so edits made in Sanity Studio show up without a redeploy.
export const revalidate = 60;

const FEATURED_PROJECT_SLUGS = [
  "subsig-saas-reputation-platform",
  "unodc-trmis-training-management-system",
  "unodc-pmis-prison-management-information-system",
];

export default async function Page() {
  const allProjects = await getAllProjects();

  const featuredProjects = FEATURED_PROJECT_SLUGS.map((slug) =>
    allProjects.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => p !== undefined);

  return <HomePage featuredProjects={featuredProjects} />;
}
