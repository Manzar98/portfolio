"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Reveal } from "./reveal";
import { Header } from "./header";
import { Footer } from "./footer";
import { ContactForm } from "./contact-form";
import type { Project } from "@/types/content";
import { resolveImageUrl } from "@/sanity/lib/image";

const WORK_HISTORY = [
  {
    period: "Jul 2025 – Present",
    current: true,
    title: "Full Stack Engineer",
    org: "Deltacron",
    description:
      "Leading backend and API development for Subsig (Subscribed.fyi) — a B2B SaaS platform for social-mention tracking and review analytics. Owning monetization, the public API, analytics, and infrastructure end-to-end with Laravel, MySQL, and Redis.",
  },
  {
    period: "Aug 2023 – Nov 2024",
    title: "Full Stack Engineer (Consultant)",
    org: "United Nations Office on Drugs and Crime, Pakistan (UNODC)",
    description:
      "Built PMIS, a CRM-style React.js frontend spanning 35+ modules for prison management, and TRMIS, a Node.js/Express training-management backend serving 15 role-scoped user types — improving operations by 50% and reducing delays by 30%.",
  },
  {
    period: "Sep 2020 – Dec 2024",
    title: "Sr. Full Stack Engineer",
    org: "Travel Resorts of America",
    description:
      "Built a Social Inbox unifying Facebook, Google My Business, and Microsoft Graph email into one dashboard, Digital Engagement and Dealer apps in Microsoft Dynamics 365, and a Members Portal serving 1,000+ active customers monthly.",
  },
  {
    period: "Mar 2017 – Dec 2019",
    title: "Full Stack Engineer",
    org: "Net-Connect.us",
    description:
      "Developed an agent management system (ATRMS) and a hotel reservation platform, plus frontend work for a smart school system and a payment gateway plugin with AES-256 encryption for a nonprofit trust.",
  },
];

const EDUCATION = [
  {
    degree: "MSc, Peace and Conflict Studies",
    school: "University of Peshawar",
    period: "Spring 2020",
  },
  {
    degree: "BSc, Bachelor of Computer Science (2 Years Program)",
    school: "University of Peshawar",
    period: "Spring 2016",
  },
];

const KEY_PROJECTS = [
  {
    title: "Subsig Billing & Public API",
    description: "End-to-end Stripe billing with usage-based add-ons, plus a metered public REST API with enterprise-grade key management and rate limiting.",
  },
  {
    title: "UNODC Prison Management System",
    description: "CRM-style React.js frontend spanning 35+ interconnected modules, with role-based access control ensuring 100% data-policy compliance.",
  },
  {
    title: "Enterprise Knowledge Automation",
    description: "Document ingestion pipelines and RAG-based knowledge automation with the OpenAI API, plus Slack chatbot integrations for real-time internal Q&A.",
  },
];

const SKILL_CATEGORIES = [
  {
    title: "Frontend",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2" />,
    skills: ["React.js", "Next.js", "Angular", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />,
    skills: ["Node.js", "Express", "Python (FastAPI/Flask)", "PHP (Laravel)", "GraphQL", "RESTful APIs"],
  },
  {
    title: "AI & Automation",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />,
    skills: ["OpenAI API", "RAG", "n8n"],
  },
  {
    title: "DevOps & Data",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />,
    skills: ["Docker", "CI/CD", "Microservices", "MySQL", "PostgreSQL", "MongoDB", "Git"],
  },
];

interface HomePageProps {
  featuredProjects: Project[];
}

export function HomePage({ featuredProjects }: HomePageProps) {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const ids = ["contact", "experience", "about", "work", "services", "hero"];

    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 60;
      if (atBottom) { setActiveSection("contact"); return; }
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 130) {
          setActiveSection(id);
          return;
        }
      }
    };

    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <Header activeSection={activeSection} />
      <main>
        {/* ═══ HERO ═══ */}
        <section id="hero" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-zinc-200/50 dark:bg-zinc-800/30 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

          <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 w-full">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <Reveal as="p" className="text-sm font-medium text-accent tracking-widest uppercase mb-4">
                  Available for work
                </Reveal>
                <Reveal delay={1} as="h1" className="font-display font-bold text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-zinc-900 dark:text-white mb-6">
                  Hi, I&apos;m <span className="text-accent">Manzar</span>
                </Reveal>
                <Reveal delay={2} as="p" className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 font-light leading-relaxed max-w-md mb-10">
                  <strong className="font-medium text-zinc-700 dark:text-zinc-300">
                    Full Stack Engineer
                  </strong>
                  . I build and scale end-to-end web applications — from responsive frontend interfaces to backend APIs and cloud infrastructure.
                </Reveal>
                <Reveal delay={3} className="flex flex-wrap gap-4">
                  <Link
                    href="#work"
                    className="shimmer inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-medium px-7 py-3.5 rounded-full hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors text-sm"
                  >
                    View my work
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </Link>
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-2 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 font-medium px-7 py-3.5 rounded-full hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-sm"
                  >
                    Get in touch
                  </Link>
                </Reveal>
                <Reveal delay={4} className="flex gap-8 mt-14 pt-8 border-t border-zinc-100 dark:border-zinc-900">
                  <div>
                    <p className="font-display font-bold text-3xl text-zinc-900 dark:text-white">7y+</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Experience</p>
                  </div>
                  <div>
                    <p className="font-display font-bold text-3xl text-zinc-900 dark:text-white">12+</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Systems shipped</p>
                  </div>
                  <div>
                    <p className="font-display font-bold text-3xl text-zinc-900 dark:text-white">5</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Companies &amp; orgs</p>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={2} className="flex justify-center md:justify-end">
                <div className="relative w-full max-w-md">
                  <div className="rounded-2xl overflow-hidden shadow-2xl bg-[#0d1117] border border-zinc-800">
                    <div className="flex items-center gap-1.5 px-4 py-3 bg-[#161b22] border-b border-zinc-800">
                      <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                      <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                      <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
                      <span className="ml-3 text-xs text-zinc-500 font-mono">manzar.ts</span>
                    </div>
                    <pre className="p-5 text-[13px] leading-relaxed font-mono overflow-x-auto">
                      <code>
                        <span className="text-[#ff7b72]">const</span> <span className="text-[#79c0ff]">engineer</span> = {"{"}
                        {"\n"}  <span className="text-[#7ee787]">name</span>: <span className="text-[#a5d6ff]">&quot;Muhammad Manzar Noman&quot;</span>,
                        {"\n"}  <span className="text-[#7ee787]">role</span>: <span className="text-[#a5d6ff]">&quot;Full Stack Engineer&quot;</span>,
                        {"\n"}  <span className="text-[#7ee787]">experience</span>: <span className="text-[#79c0ff]">7</span>,
                        {"\n"}  <span className="text-[#7ee787]">stack</span>: [<span className="text-[#a5d6ff]">&quot;React&quot;</span>, <span className="text-[#a5d6ff]">&quot;Node.js&quot;</span>, <span className="text-[#a5d6ff]">&quot;Python&quot;</span>],
                        {"\n"}  <span className="text-[#7ee787]">available</span>: <span className="text-[#79c0ff]">true</span>,
                        {"\n"}{"}"};
                      </code>
                    </pre>
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-accent text-white font-display font-bold text-sm px-4 py-2.5 rounded-2xl shadow-lg">
                    Open to projects
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ═══ SERVICES ═══ */}
        <section id="services" className="py-24 bg-zinc-50 dark:bg-zinc-900/40">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-14">
              <Reveal as="p" className="text-xs font-medium text-accent tracking-widest uppercase mb-3">What I do</Reveal>
              <Reveal delay={1} as="h2" className="font-display font-bold text-4xl md:text-5xl text-zinc-900 dark:text-white">Services</Reveal>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <Reveal delay={1} as="article" className="card-h group bg-white dark:bg-zinc-900 rounded-2xl p-8 border border-zinc-100 dark:border-zinc-800 hover:border-accent">
                <div className="w-12 h-12 flex items-center justify-center bg-orange-50 dark:bg-zinc-800 rounded-xl mb-6 group-hover:bg-accent/10 transition-colors">
                  <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white mb-3">Backend &amp; APIs</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">RESTful and GraphQL APIs, microservices, and database design with Node.js, Python (FastAPI/Flask), and Laravel — built to scale from MVP to production load.</p>
              </Reveal>

              <Reveal delay={2} as="article" className="card-h group bg-zinc-900 dark:bg-zinc-800 rounded-2xl p-8 border border-zinc-800 hover:border-accent">
                <div className="w-12 h-12 flex items-center justify-center bg-zinc-800 dark:bg-zinc-700 rounded-xl mb-6 group-hover:bg-accent/20 transition-colors">
                  <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-3">Frontend Dev</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">Responsive, production-grade interfaces with React, Angular, and Next.js — from CRM-style dashboards to customer-facing products.</p>
              </Reveal>

              <Reveal delay={3} as="article" className="card-h group bg-white dark:bg-zinc-900 rounded-2xl p-8 border border-zinc-100 dark:border-zinc-800 hover:border-accent">
                <div className="w-12 h-12 flex items-center justify-center bg-orange-50 dark:bg-zinc-800 rounded-xl mb-6 group-hover:bg-accent/10 transition-colors">
                  <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white mb-3">AI &amp; Automation</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">Document ingestion pipelines, RAG systems, and chatbot integrations with the OpenAI API — turning internal knowledge into real-time, queryable tools.</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ═══ WORK ═══ */}
        <section id="work" className="py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
              <div>
                <Reveal as="p" className="text-xs font-medium text-accent tracking-widest uppercase mb-3">Portfolio</Reveal>
                <Reveal delay={1} as="h2" className="font-display font-bold text-4xl md:text-5xl text-zinc-900 dark:text-white">Selected work</Reveal>
              </div>
              <Reveal delay={1} className="self-start sm:self-auto">
                <Link href="/projects" className="text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-accent transition-colors nl">
                  All projects →
                </Link>
              </Reveal>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {featuredProjects[0] && (
                <Reveal delay={1} as="article" className="card-h group rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 hover:border-accent md:row-span-2">
                  <div className="pf w-full h-64 md:h-80 relative">
                    <Image src={resolveImageUrl(featuredProjects[0].image, { width: 900, height: 720 })} alt={featuredProjects[0].title} fill className="object-cover" loading="lazy" />
                  </div>
                  <div className="p-7">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {featuredProjects[0].tags.map((tag) => (
                        <span key={tag} className={`text-xs px-3 py-1 rounded-full ${tag === featuredProjects[0].categoryLabel ? "bg-orange-50 dark:bg-zinc-800 text-accent border border-orange-200 dark:border-zinc-700" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"}`}>{tag}</span>
                      ))}
                    </div>
                    <Link href={`/projects/${featuredProjects[0].slug}`}>
                      <h3 className="font-display font-bold text-2xl text-zinc-900 dark:text-white mb-2">{featuredProjects[0].title}</h3>
                    </Link>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-5">{featuredProjects[0].summary}</p>
                    <Link href={`/projects/${featuredProjects[0].slug}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 dark:text-white nl">
                      View case study{" "}
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </Reveal>
              )}

              {featuredProjects.slice(1, 3).map((project, i) => (
                <Reveal key={project.slug} delay={(i + 2) as 1 | 2 | 3 | 4} as="article" className="card-h group rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 hover:border-accent">
                  <div className="pf w-full h-48 relative">
                    <Image src={resolveImageUrl(project.image, { width: 600, height: 450 })} alt={project.title} fill className="object-cover" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.tags.map((tag) => (
                        <span key={tag} className={`text-xs px-3 py-1 rounded-full ${tag === project.categoryLabel ? "bg-orange-50 dark:bg-zinc-800 text-accent border border-orange-200 dark:border-zinc-700" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"}`}>{tag}</span>
                      ))}
                    </div>
                    <Link href={`/projects/${project.slug}`}>
                      <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white mb-1.5">{project.title}</h3>
                    </Link>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4">{project.summary}</p>
                    <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 dark:text-white nl">
                      View case study →
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ ABOUT ═══ */}
        <section id="about" className="py-24 bg-zinc-50 dark:bg-zinc-900/40">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <Reveal className="order-2 md:order-1">
                <div className="pf w-full aspect-square max-w-sm mx-auto rounded-3xl relative">
                  <Image
                    src="/manzar-noman.jpeg"
                    alt="Muhammad Manzar Noman"
                    fill
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
              </Reveal>

              <div className="order-1 md:order-2">
                <Reveal as="p" className="text-xs font-medium text-accent tracking-widest uppercase mb-3">About me</Reveal>
                <Reveal delay={1} as="h2" className="font-display font-bold text-4xl md:text-5xl text-zinc-900 dark:text-white leading-tight mb-6">
                  A bit about<br />who I am
                </Reveal>
                <Reveal delay={2} as="p" className="text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4">
                  I&apos;m Manzar, a Full Stack Engineer with 7+ years of experience building and scaling end-to-end web applications — from responsive frontend interfaces to backend APIs and cloud infrastructure. I&apos;ve shipped CRM platforms, SaaS products, booking systems, and AI-powered automation across enterprise and startup environments, including a consulting engagement with the UN Office on Drugs and Crime.
                </Reveal>
                <Reveal delay={3} as="p" className="text-zinc-500 dark:text-zinc-400 leading-relaxed mb-8">
                  I own features end-to-end — from database schema through UI — and I&apos;m comfortable across the stack: React, Angular and Next.js on the frontend; Node.js, TypeScript and Python on the backend.
                </Reveal>
              </div>
            </div>

            <div className="mt-20">
              <div className="text-center mb-14">
                <Reveal as="p" className="text-xs font-medium text-accent tracking-widest uppercase mb-3">What I work with</Reveal>
                <Reveal delay={1} as="h2" className="font-display font-bold text-4xl md:text-5xl text-zinc-900 dark:text-white">Technical Skills</Reveal>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {SKILL_CATEGORIES.map((cat, i) => (
                  <Reveal key={cat.title} delay={((i % 4) + 1) as 1 | 2 | 3 | 4} as="article" className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-100 dark:border-zinc-800">
                    <div className="w-12 h-12 flex items-center justify-center bg-orange-50 dark:bg-zinc-800 rounded-xl mb-5">
                      <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        {cat.icon}
                      </svg>
                    </div>
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-4">{cat.title}</p>
                    <div className="flex flex-wrap gap-2" role="list" aria-label={`${cat.title} skills`}>
                      {cat.skills.map((skill) => (
                        <span key={skill} role="listitem" className="stag text-sm bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 px-3 py-1.5 rounded-full hover:border-accent">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ EXPERIENCE ═══ */}
        <section id="experience" className="py-24 bg-zinc-50 dark:bg-zinc-900/40">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-14">
              <Reveal as="p" className="text-xs font-medium text-accent tracking-widest uppercase mb-3">My journey</Reveal>
              <Reveal delay={1} as="h2" className="font-display font-bold text-4xl md:text-5xl text-zinc-900 dark:text-white">Experience</Reveal>
            </div>

            <div className="grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2">
                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white mb-6">Work</h3>
                <div className="relative pl-8 border-l-2 border-zinc-200 dark:border-zinc-800 space-y-8">
                  {WORK_HISTORY.map((job, i) => (
                    <Reveal key={job.org + job.period} delay={((i % 4) + 1) as 1 | 2 | 3 | 4} className="relative">
                      <span className="absolute -left-[2.35rem] top-1.5 w-3 h-3 rounded-full bg-accent ring-4 ring-zinc-50 dark:ring-zinc-900/40" aria-hidden="true" />
                      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-100 dark:border-zinc-800">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-xs font-medium text-accent">{job.period}</span>
                          {job.current && (
                            <span className="text-xs font-medium bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full">Now</span>
                          )}
                        </div>
                        <p className="font-display font-bold text-zinc-900 dark:text-white">{job.title}</p>
                        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-2">{job.org}</p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{job.description}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white mb-6">Education</h3>
                <div className="space-y-4 mb-10">
                  {EDUCATION.map((edu, i) => (
                    <Reveal key={edu.degree} delay={((i % 4) + 1) as 1 | 2 | 3 | 4} className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-100 dark:border-zinc-800">
                      <p className="font-display font-bold text-zinc-900 dark:text-white text-sm">{edu.degree}</p>
                      <p className="text-sm font-medium text-accent mb-2">{edu.school}</p>
                      <p className="text-xs text-zinc-400">{edu.period}</p>
                    </Reveal>
                  ))}
                </div>

                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white mb-6">Key Projects</h3>
                <div className="space-y-4">
                  {KEY_PROJECTS.map((project, i) => (
                    <Reveal key={project.title} delay={((i % 4) + 1) as 1 | 2 | 3 | 4} className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-100 dark:border-zinc-800">
                      <p className="font-display font-bold text-zinc-900 dark:text-white text-sm mb-2">{project.title}</p>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{project.description}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ CONTACT ═══ */}
        <section id="contact" className="py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="bg-zinc-900 dark:bg-zinc-800 rounded-3xl p-10 md:p-16 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-accent/10 rounded-full blur-2xl pointer-events-none" aria-hidden="true" />

              <div className="relative z-10 grid md:grid-cols-2 gap-12 items-start">
                <div>
                  <Reveal as="p" className="text-xs font-medium text-accent tracking-widest uppercase mb-3">Get in touch</Reveal>
                  <Reveal delay={1} as="h2" className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-5">
                    Let&apos;s work<br />together
                  </Reveal>
                  <Reveal delay={2} as="p" className="text-zinc-400 leading-relaxed mb-8">
                    I&apos;m open to full stack engineering roles and contract work, short or long-term. New product, existing platform, or just a second pair of eyes — let&apos;s talk.
                  </Reveal>
                  <Reveal delay={3} className="flex flex-col gap-4">
                    <a href="mailto:manzarnouman@gmail.com" className="group flex items-center gap-3 text-zinc-400 hover:text-white transition-colors">
                      <span className="w-9 h-9 flex items-center justify-center bg-zinc-800 rounded-lg group-hover:bg-accent/20 transition-colors shrink-0">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                      </span>
                      <span className="text-sm">manzarnouman@gmail.com</span>
                    </a>
                    <a href="https://linkedin.com/in/manzar-nouman" rel="noopener noreferrer" target="_blank" className="group flex items-center gap-3 text-zinc-400 hover:text-white transition-colors">
                      <span className="w-9 h-9 flex items-center justify-center bg-zinc-800 rounded-lg group-hover:bg-accent/20 transition-colors shrink-0">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                      </span>
                      <span className="text-sm">linkedin.com/in/manzar-nouman</span>
                    </a>
                    <a href="https://github.com/manzar98" rel="noopener noreferrer" target="_blank" className="group flex items-center gap-3 text-zinc-400 hover:text-white transition-colors">
                      <span className="w-9 h-9 flex items-center justify-center bg-zinc-800 rounded-lg group-hover:bg-accent/20 transition-colors shrink-0">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                      </span>
                      <span className="text-sm">github.com/manzar98</span>
                    </a>
                  </Reveal>
                </div>

                <Reveal delay={2}>
                  <ContactForm />
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
