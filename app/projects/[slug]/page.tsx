import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { resolveImageUrl } from "@/sanity/lib/image";

interface Props {
  params: Promise<{ slug: string }>;
}

// Revalidate every 60s so edits made in Sanity Studio show up without a redeploy.
export const revalidate = 60;

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getProjectBySlug(slug);
  if (!result) return {};
  return {
    title: `${result.project.title} · Case Study — Muhammad Manzar Noman`,
    description: result.project.summary,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const result = await getProjectBySlug(slug);
  if (!result) notFound();

  const { project, content } = result;
  const allProjects = await getAllProjects();
  const related = allProjects.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <Header />
      <main>
        <article>
          <header className="pt-32 pb-10 max-w-4xl mx-auto px-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-accent transition-colors mb-8"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              Back to projects
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-xs bg-orange-50 dark:bg-zinc-800 text-accent border border-orange-200 dark:border-zinc-700 px-2.5 py-1 rounded-full">
                {project.categoryLabel}
              </span>
              {project.tags.filter((t) => t !== project.categoryLabel).map((tag) => (
                <span key={tag} className="text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-2.5 py-1 rounded-full">
                  {tag}
                </span>
              ))}
              <span className="text-xs text-zinc-400 ml-1">
                {project.year}{project.timeline ? ` · ${project.timeline}` : ""}
              </span>
            </div>

            <Reveal as="h1" className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-zinc-900 dark:text-white leading-tight mb-6">
              {project.title}
            </Reveal>

            <Reveal delay={1} as="p" className="text-xl text-zinc-500 dark:text-zinc-400 leading-relaxed mb-10 max-w-2xl">
              {project.summary}
            </Reveal>

            {(project.client || project.role || project.timeline || project.deliverables) && (
              <Reveal delay={2} className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 border-t border-b border-zinc-100 dark:border-zinc-900">
                {project.client && (
                  <div>
                    <p className="text-xs text-zinc-400 uppercase tracking-widest mb-1">Client</p>
                    <p className="font-medium text-zinc-900 dark:text-white text-sm">{project.client}</p>
                  </div>
                )}
                {project.role && (
                  <div>
                    <p className="text-xs text-zinc-400 uppercase tracking-widest mb-1">Role</p>
                    <p className="font-medium text-zinc-900 dark:text-white text-sm">{project.role}</p>
                  </div>
                )}
                {project.timeline && (
                  <div>
                    <p className="text-xs text-zinc-400 uppercase tracking-widest mb-1">Timeline</p>
                    <p className="font-medium text-zinc-900 dark:text-white text-sm">{project.timeline}</p>
                  </div>
                )}
                {project.deliverables && (
                  <div>
                    <p className="text-xs text-zinc-400 uppercase tracking-widest mb-1">Deliverables</p>
                    <p className="font-medium text-zinc-900 dark:text-white text-sm">{project.deliverables.join(", ")}</p>
                  </div>
                )}
              </Reveal>
            )}
          </header>

          <div className="max-w-6xl mx-auto px-6 mb-16">
            <Reveal className="pf w-full h-72 md:h-[480px] rounded-3xl relative">
              <Image
                src={resolveImageUrl(project.image, { width: 1200, height: 800 })}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
            </Reveal>
          </div>

          {project.gallery && project.gallery.length > 0 && (
            <div className="max-w-6xl mx-auto px-6 mb-16 grid sm:grid-cols-2 gap-6">
              {project.gallery.map((image, i) => (
                <Reveal key={i} delay={((i % 4) + 1) as 1 | 2 | 3 | 4} className="pf w-full h-64 md:h-80 rounded-2xl relative">
                  <Image
                    src={resolveImageUrl(image, { width: 900, height: 600 })}
                    alt={`${project.title} screenshot ${i + 1}`}
                    fill
                    className="object-cover"
                    loading="lazy"
                  />
                </Reveal>
              ))}
            </div>
          )}

          {project.hasFullCaseStudy ? (
            <div className="max-w-3xl mx-auto px-6 pb-16 prose-cs">
              <MDXRemote source={content} />
            </div>
          ) : (
            <div className="max-w-3xl mx-auto px-6 pb-16 text-center">
              <p className="text-zinc-500 dark:text-zinc-400 text-lg mb-2">Full case study coming soon.</p>
              <p className="text-zinc-400 text-sm">{project.summary}</p>
            </div>
          )}
        </article>

        {related.length > 0 && (
          <section className="bg-zinc-50 dark:bg-zinc-900/50 py-16">
            <div className="max-w-6xl mx-auto px-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-display font-bold text-2xl text-zinc-900 dark:text-white">More projects</h2>
                <Link href="/projects" className="text-sm font-medium text-accent nl hidden md:block">View all →</Link>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {related.map((p) => (
                  <article key={p.slug} className="card-h group bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800 hover:border-accent transition-colors">
                    <div className="pf w-full h-44 relative">
                      <Image src={resolveImageUrl(p.image, { width: 500, height: 350 })} alt={p.title} fill className="object-cover" loading="lazy" />
                    </div>
                    <div className="p-5">
                      <div className="flex gap-2 mb-2">
                        <span className="text-xs bg-orange-50 dark:bg-zinc-800 text-accent border border-orange-200 dark:border-zinc-700 px-2.5 py-1 rounded-full">{p.categoryLabel}</span>
                      </div>
                      <Link href={`/projects/${p.slug}`}>
                        <h3 className="font-display font-bold text-base text-zinc-900 dark:text-white mb-2 group-hover:text-accent transition-colors">{p.title}</h3>
                      </Link>
                      <Link href={`/projects/${p.slug}`} className="text-sm font-medium text-accent nl">View project →</Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="bg-zinc-900 dark:bg-zinc-800 rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-accent/10 rounded-full blur-2xl pointer-events-none" aria-hidden="true" />
              <div className="relative z-10">
                <p className="text-xs font-medium text-accent tracking-widest uppercase mb-4">Ready to start?</p>
                <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">Got a similar project?</h2>
                <p className="text-zinc-400 max-w-md mx-auto mb-8">I&apos;m available for new projects. Tell me about what you&apos;re building and let&apos;s see if we&apos;re a good fit.</p>
                <Link href="/#contact" className="inline-flex items-center gap-2 shimmer bg-accent text-white font-medium px-8 py-3.5 rounded-full hover:bg-accent-light transition-colors">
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
