"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { BlogPost, BlogCategory } from "@/types/content";

const FILTERS: { value: "all" | BlogCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "Design", label: "Design" },
  { value: "Dev", label: "Dev" },
  { value: "Freelance", label: "Freelance" },
];

export function BlogGrid({ posts }: { posts: BlogPost[] }) {
  const [active, setActive] = useState<"all" | BlogCategory>("all");

  const visible = active === "all" ? posts : posts.filter((p) => p.category === active);

  return (
    <>
      <div className="flex flex-wrap gap-2 mt-8">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setActive(f.value)}
            className={`text-sm px-4 py-1.5 rounded-full border transition-colors ${
              active === f.value
                ? "bg-accent text-white border-accent"
                : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700 hover:border-accent"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {visible.map((post) => (
          <article
            key={post.slug}
            className="card-h group bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800 hover:border-accent"
          >
            <div className="pf w-full h-44 relative">
              <Image src={post.image} alt={post.title} fill className="object-cover" loading="lazy" />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs bg-orange-50 dark:bg-zinc-800 text-accent border border-orange-200 dark:border-zinc-700 px-2.5 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-xs text-zinc-400">
                  {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </span>
              </div>
              <Link href={`/blog/${post.slug}`}>
                <h3 className="font-display font-bold text-lg text-zinc-900 dark:text-white mb-2 group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
              </Link>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 dark:text-white nl">
                Read more →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
