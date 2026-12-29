"use client";

import { useState } from "react";
import ScrollReveal from "@/components/website/ScrollReveal";

const FILTERS = [
  { key: "all", label: "All Card Services" },
  { key: "active", label: "Signed Partner" },
  { key: "education", label: "(In Progress) Services" },
 /*  { key: "education", label: "Schools (In Progress)" },
  { key: "health", label: "Labs & Medical Stores" }, */
  { key: "future", label: "Future Services" },
];

const PROJECTS = [
  {
    category: "active",
    badge: "Active Partner",
    badgeClass: "bg-emerald-100 text-emerald-800",
    title: "Al-Kawthar University",
    description:
      "Our first officially signed university partner for the KCP Family Support Discount Card. Any eligible family member can benefit using the family's card.",
    metricLabel: "Status: Signed & Active",
    progressLabel: "Live Now",
    progressClass: "text-emerald-700",
    barClass: "bg-emerald-600",
    width: "100%",
  },
  {
    category: "education",
    badge: "In Progress",
    badgeClass: "bg-blue-100 text-brand-blue",
    title: "Partner Schools",
    description:
      "We are actively coordinating with schools to expand family tuition and fee discount benefits under the KCP Family Support Card. Partner names will be announced upon signing.",
    metricLabel: "Status: Discussions Underway",
    progressLabel: "Coming Soon",
    progressClass: "text-brand-blue",
    barClass: "bg-brand-royal",
    width: "55%",
  },
  {
    category: "education",
    badge: "In Progress",
    badgeClass: "bg-amber-100 text-amber-800",
    title: "Diagnostic Laboratories & Medical Stores",
    description:
      "Agreements are being worked on with diagnostic laboratories and medical stores so cardholder families can receive concessions on tests and medicines.",
    metricLabel: "Status: Onboarding Soon",
    progressLabel: "Coming Soon",
    progressClass: "text-amber-700",
    barClass: "bg-amber-600",
    width: "45%",
  },
  {
    category: "future",
    badge: "Roadmap",
    badgeClass: "bg-slate-200 text-slate-700",
    title: "More Services Coming Soon",
    description:
      "Just like the Family Support Discount Card, Kokan Community Pakistan plans to introduce additional community support services as more communities join us.",
    metricLabel: "Status: Future Expansion",
    progressLabel: "Planned",
    progressClass: "text-slate-600",
    barClass: "bg-brand-navy",
    width: "30%",
  },
];

export default function ProjectsShowcase() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 mb-12">
          <div>
            <span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-brand-blue text-xs font-bold uppercase tracking-wider">
              Discount Card Roadmap
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark mt-3">
              Current &amp; Upcoming Services
            </h2>
            <p className="text-slate-600 mt-2 max-w-xl">
              Al-Kawthar University is our first signed partner for the Family
              Support Discount Card, while partnerships with schools,
              laboratories, and medical stores are actively in progress.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 bg-slate-100 p-1.5 rounded-2xl">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                    isActive
                      ? "bg-brand-blue text-white"
                      : "text-slate-700 hover:bg-white"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProjects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.08} className="h-full">
            <div
              className="rounded-2xl border border-slate-200 p-6 bg-slate-50/60 hover:bg-white hover:shadow-card transition h-full"
            >
              <span
                className={`px-3 py-1 rounded-full text-[11px] font-bold ${project.badgeClass}`}
              >
                {project.badge}
              </span>
              <h3 className="font-heading font-extrabold text-lg text-brand-dark mt-4">
                {project.title}
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {project.description}
              </p>
              <div className="mt-5">
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-slate-600">{project.metricLabel}</span>
                  <span className={project.progressClass}>
                    {project.progressLabel}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${project.barClass}`}
                    style={{ width: project.width }}
                  />
                </div>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
