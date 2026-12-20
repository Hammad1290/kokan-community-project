"use client";

import { useState } from "react";

const FILTERS = [
  { key: "all", label: "All KCP Programs" },
  { key: "card", label: "Discount Card" },
  { key: "ration", label: "Food & Ration" },
  { key: "healthcare", label: "Healthcare & Ambulance" },
  { key: "education", label: "Education & Skills" },
];

const PROJECTS = [
  {
    category: "card",
    badge: "KCP Privilege Card",
    badgeClass: "bg-brand-navy text-white",
    title: "Unified Discount Card for All Communities",
    description:
      "Members from any Kokani or local community apply once via our form to unlock verified fee concessions at schools & universities and discounts at partner hospitals.",
    metricLabel: "Partner Network: Schools & Hospitals",
    progressLabel: "Active Registration",
    progressClass: "text-brand-blue",
    barClass: "bg-brand-blue",
    width: "90%",
  },
  {
    category: "ration",
    badge: "Food Security",
    badgeClass: "bg-amber-100 text-amber-800",
    title: "Monthly Ration & Essential Family Kits",
    description:
      "Confidential doorstep distribution of staple groceries, cooking essentials, and Ramadan hampers for deserving families, widows, and low-income households.",
    metricLabel: "Families Supported Monthly: 1,200+",
    progressLabel: "96% Target Met",
    progressClass: "text-amber-700",
    barClass: "bg-amber-600",
    width: "96%",
  },
  {
    category: "healthcare",
    badge: "Medical & Emergency",
    badgeClass: "bg-emerald-100 text-emerald-800",
    title: "Ambulance, Medical Supplies & Hospital Aid",
    description:
      "Rapid-response ambulance shifting, emergency medicines, diagnostic lab discounts, and timely financial help for critical hospital treatments.",
    metricLabel: "24/7 Emergency Medical Response",
    progressLabel: "88% Active",
    progressClass: "text-emerald-700",
    barClass: "bg-emerald-600",
    width: "88%",
  },
  {
    category: "education",
    badge: "Youth & Education",
    badgeClass: "bg-blue-100 text-brand-blue",
    title: "IT & English Institute + Tuition Relief",
    description:
      "School and university fee concessions alongside KCP's IT & English Language training courses—equipping youth with Graphic Design, computing, and career skills.",
    metricLabel: "Students & Trainees Empowered",
    progressLabel: "92% Enrolled",
    progressClass: "text-brand-blue",
    barClass: "bg-brand-royal",
    width: "92%",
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
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-brand-blue text-xs font-bold uppercase tracking-wider">
              Kokan Help Foundation Impact
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark mt-3">
              Active Welfare Programs &amp; Community Services
            </h2>
            <p className="text-slate-600 mt-2 max-w-2xl">
              Every initiative below is organized by Kokan Help Foundation to
              deliver practical, dignified support to families across all
              participating communities.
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

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProjects.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl border border-slate-200 p-6 bg-slate-50/60 hover:bg-white hover:shadow-card transition"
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
          ))}
        </div>
      </div>
    </section>
  );
}
