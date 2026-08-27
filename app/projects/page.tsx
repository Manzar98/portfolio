import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProjectsGrid } from "@/components/projects-grid";
import { Reveal } from "@/components/reveal";
import { getAllProjects } from "@/lib/projects";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects — Muhammad Manzar Noman",
  description:
    "A complete look at my work across UI/UX design, frontend development and landing pages.",
};

// Revalidate every 60s so edits made in Sanity Studio show up without a redeploy.
export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <>
      <Header />
      <main>
        <section className="pt-36 pb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <Reveal as="p" className="text-xs font-medium text-accent tracking-widest uppercase mb-3">Portfolio</Reveal>
            <Reveal delay={1} as="h1" className="font-display font-bold text-5xl md:text-6xl text-zinc-900 dark:text-white leading-tight mb-4">
              All Projects
            </Reveal>
            <Reveal delay={2} as="p" className="text-lg text-zinc-500 dark:text-zinc-400 max-w-xl leading-relaxed">
              A complete look at my work across UI/UX design, frontend development and landing pages.
            </Reveal>
            <ProjectsGrid projects={projects} />
          </div>
        </section>

        <section className="pb-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="bg-zinc-900 dark:bg-zinc-800 rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-accent/10 rounded-full blur-2xl pointer-events-none" aria-hidden="true" />
              <div className="relative z-10">
                <p className="text-xs font-medium text-accent tracking-widest uppercase mb-4">Ready to start?</p>
                <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">Want your project here?</h2>
                <p className="text-zinc-400 max-w-md mx-auto mb-8">
                  I&apos;m available for new projects. Tell me about what you&apos;re building and let&apos;s see if we&apos;re a good fit.
                </p>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 shimmer bg-accent text-white font-medium px-8 py-3.5 rounded-full hover:bg-accent-light transition-colors"
                >
                  Start a project →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
