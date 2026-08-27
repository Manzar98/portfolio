import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BlogGrid } from "@/components/blog-grid";
import { Reveal } from "@/components/reveal";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — Muhammad Manzar Noman",
  description:
    "Thoughts on UI/UX design, frontend development, and the realities of full-time freelancing. No fluff.",
};

// Revalidate every 60s so edits made in Sanity Studio show up without a redeploy.
export const revalidate = 60;

export default async function BlogPage() {
  const posts = await getAllPosts();
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-36 pb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <Reveal as="p" className="text-xs font-medium text-accent tracking-widest uppercase mb-3">Writing</Reveal>
            <Reveal delay={1} as="h1" className="font-display font-bold text-5xl md:text-6xl text-zinc-900 dark:text-white leading-tight mb-4">
              The Blog
            </Reveal>
            <Reveal delay={2} as="p" className="text-lg text-zinc-500 dark:text-zinc-400 max-w-xl leading-relaxed">
              Thoughts on UI/UX design, frontend development, and the realities of full-time freelancing. No fluff.
            </Reveal>
          </div>
        </section>

        {/* Featured */}
        {featured && (
          <section className="pb-16">
            <div className="max-w-6xl mx-auto px-6">
              <Reveal>
                <Link
                  href={`/blog/${featured.slug}`}
                  className="group block rounded-3xl overflow-hidden bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 hover:border-accent transition-colors"
                >
                  <div className="grid md:grid-cols-2">
                    <div className="pf h-64 md:h-auto relative">
                      <Image src={featured.image} alt={featured.title} fill className="object-cover" loading="lazy" />
                    </div>
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-xs bg-orange-50 dark:bg-zinc-800 text-accent border border-orange-200 dark:border-zinc-700 px-2.5 py-1 rounded-full">
                          {featured.category}
                        </span>
                        <span className="text-xs text-zinc-400">
                          {new Date(featured.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} · {featured.readTime}
                        </span>
                      </div>
                      <h2 className="font-display font-bold text-2xl md:text-3xl text-zinc-900 dark:text-white mb-4 group-hover:text-accent transition-colors">
                        {featured.title}
                      </h2>
                      <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6">{featured.excerpt}</p>
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent nl">
                        Read article →
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            </div>
          </section>
        )}

        {/* All articles */}
        <section className="pb-24">
          <div className="max-w-6xl mx-auto px-6">
            <BlogGrid posts={rest} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
