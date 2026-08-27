"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project, ProjectCategory } from "@/types/content";
import { resolveImageUrl } from "@/sanity/lib/image";

const FILTER_OPTIONS: { value: "all" | ProjectCategory; label: string }[] = [
  { value: "all", label: "All (9)" },
  { value: "saas", label: "SaaS" },
  { value: "landing", label: "Landing page" },
  { value: "agency", label: "Agency" },
  { value: "ecommerce", label: "E-commerce" },
];

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");

  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="flex flex-wrap gap-2 mt-8">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setFilter(opt.value)}
            className={`text-sm px-4 py-1.5 rounded-full border transition-colors ${
              filter === opt.value
                ? "bg-accent text-white border-accent"
                : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700 hover:border-accent"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <section className="pb-24 mt-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((project) => (
            <article
              key={project.slug}
              className="card-h group h-full rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 hover:border-accent transition-colors"
            >
              <Link href={`/projects/${project.slug}`} className="block pf w-full h-52 relative">
                <Image src={resolveImageUrl(project.image, { width: 700, height: 500 })} alt={project.title} fill className="object-cover" loading="lazy" />
              </Link>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs px-2.5 py-1 rounded-full ${
                        tag === project.categoryLabel
                          ? "bg-orange-50 dark:bg-zinc-800 text-accent border border-orange-200 dark:border-zinc-700"
                          : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link href={`/projects/${project.slug}`}>
                  <h3 className="font-display font-bold text-lg text-zinc-900 dark:text-white mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                </Link>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4">{project.summary}</p>
                <div className="flex items-center justify-between">
                  <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 dark:text-white nl">
                    View project →
                  </Link>
                  <span className="text-xs text-zinc-400">{project.year}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {visible.length === 0 && (
          <div className="text-center py-20">
            <p className="text-zinc-400 text-sm">No projects in this category yet.</p>
          </div>
        )}
      </section>
    </>
  );
}
