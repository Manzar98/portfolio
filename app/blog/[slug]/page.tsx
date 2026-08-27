import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ReadingProgress } from "@/components/reading-progress";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

// Revalidate every 60s so edits made in Sanity Studio show up without a redeploy.
export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getPostBySlug(slug);
  if (!result) return {};
  return {
    title: `${result.post.title} — Muhammad Manzar Noman`,
    description: result.post.excerpt,
    openGraph: { title: result.post.title, type: "article" },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const result = await getPostBySlug(slug);
  if (!result) notFound();

  const { post, content } = result;
  const allPosts = await getAllPosts();
  const related = allPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <ReadingProgress />
      <Header />
      <main>
        <article>
          <header className="pt-32 pb-12 max-w-3xl mx-auto px-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-accent transition-colors mb-8"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              Back to blog
            </Link>

            <div className="flex items-center gap-3 mb-5">
              <span className="text-xs bg-orange-50 dark:bg-zinc-800 text-accent border border-orange-200 dark:border-zinc-700 px-2.5 py-1 rounded-full">
                {post.category}
              </span>
              <span className="text-xs text-zinc-400">
                {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} · {post.readTime}
              </span>
            </div>

            <h1 className="font-display font-bold text-4xl md:text-5xl text-zinc-900 dark:text-white leading-tight mb-6">
              {post.title}
            </h1>

            <p className="text-xl text-zinc-500 dark:text-zinc-400 leading-relaxed mb-8">{post.excerpt}</p>

            <div className="flex items-center gap-4 py-6 border-t border-b border-zinc-100 dark:border-zinc-900">
              <div className="pf w-12 h-12 rounded-full shrink-0 relative">
                <Image
                  src="/manzar-noman.jpeg"
                  alt="Muhammad Manzar Noman"
                  fill
                  className="object-cover"
                  loading="lazy"
                />
              </div>
              <div>
                <p className="font-medium text-zinc-900 dark:text-white text-sm">Muhammad Manzar Noman</p>
                <p className="text-xs text-zinc-500">Full Stack Engineer</p>
              </div>
            </div>
          </header>

          <div className="max-w-4xl mx-auto px-6 mb-12">
            <div className="pf w-full h-72 md:h-96 rounded-2xl relative">
              <Image src={post.image} alt={post.title} fill className="object-cover" loading="lazy" />
            </div>
          </div>

          <div className="max-w-3xl mx-auto px-6 pb-16 prose-article">
            <MDXRemote source={content} />
          </div>
        </article>

        {related.length > 0 && (
          <section className="bg-zinc-50 dark:bg-zinc-900/50 py-16">
            <div className="max-w-6xl mx-auto px-6">
              <h2 className="font-display font-bold text-2xl text-zinc-900 dark:text-white mb-8">More from the blog</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {related.map((p) => (
                  <article key={p.slug} className="card-h group bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800 hover:border-accent transition-colors">
                    <div className="pf w-full h-40 relative">
                      <Image src={p.image} alt={p.title} fill className="object-cover" loading="lazy" />
                    </div>
                    <div className="p-5">
                      <span className="text-xs text-zinc-400 mb-2 block">
                        {new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} · {p.category}
                      </span>
                      <Link href={`/blog/${p.slug}`}>
                        <h3 className="font-display font-bold text-base text-zinc-900 dark:text-white mb-2 group-hover:text-accent transition-colors">{p.title}</h3>
                      </Link>
                      <Link href={`/blog/${p.slug}`} className="text-sm font-medium text-accent nl">Read →</Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
