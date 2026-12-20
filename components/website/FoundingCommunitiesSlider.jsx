"use client";

import { useState } from "react";
import Link from "next/link";

const COMMUNITIES = [
  {
    href: "/communities/foundation",
    badge: "Founder & Lead Organization",
    title: "Kokan Help Foundation",
    description:
      "Established in 2018 in Karachi, KCP created Kokan Community Pakistan to serve deserving families with Discount Cards, monthly ration packs, ambulance & medical support, education, and emergency relief.",
    badgeClass: "bg-brand-blue text-white",
    activeCardClass: "border-2 border-brand-blue bg-blue-50/40 shadow-lg",
    idleCardClass: "border border-slate-200 bg-white hover:border-brand-blue",
    iconClass: "text-brand-blue",
    titleHoverClass: "group-hover:text-brand-blue",
    linkClass: "text-brand-blue",
    footerLabel: "KCP Flagship Initiative",
  },
  {
    href: "/communities/bahadurabad",
    badge: "Included Community",
    title: "Bahadurabad Kokan",
    description:
      "Members and families from the Bahadurabad Kokan community are welcomed into KCP's new community platform to apply for the Privilege Discount Card and access welfare facilities.",
    badgeClass: "bg-amber-100 text-amber-800",
    activeCardClass: "border-2 border-amber-500 bg-amber-50/40 shadow-lg",
    idleCardClass: "border border-slate-200 bg-white hover:border-amber-500",
    iconClass: "text-amber-600",
    titleHoverClass: "group-hover:text-amber-700",
    linkClass: "text-amber-700",
    footerLabel: "Members Welcome",
  },
  {
    href: "/communities/sahara",
    badge: "Included Community",
    title: "Kokan Sahara",
    description:
      "Families belonging to Kokan Sahara and surrounding areas can join Kokan Community Pakistan directly to receive school, university, and hospital discounts plus ration aid.",
    badgeClass: "bg-emerald-100 text-emerald-800",
    activeCardClass: "border-2 border-emerald-500 bg-emerald-50/40 shadow-lg",
    idleCardClass: "border border-slate-200 bg-white hover:border-emerald-500",
    iconClass: "text-emerald-600",
    titleHoverClass: "group-hover:text-emerald-700",
    linkClass: "text-emerald-700",
    footerLabel: "Members Welcome",
  },
];

export default function FoundingCommunitiesSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  const prevSlide = () =>
    setActiveSlide(
      (prev) => (prev + COMMUNITIES.length - 1) % COMMUNITIES.length
    );
  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % COMMUNITIES.length);

  return (
    <section className="relative -mt-10 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl shadow-card border border-slate-200/80 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-royal">
              Created by Kokan Help Foundation • Open to All Communities
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-dark mt-1">
              One Platform Welcoming Every Kokani Community
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div
              className="flex gap-1.5"
              aria-label="Community slide indicators"
            >
              {COMMUNITIES.map((item, index) => (
                <button
                  key={item.href}
                  type="button"
                  aria-label={`Highlight ${item.title}`}
                  onClick={() => setActiveSlide(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    activeSlide === index
                      ? "w-8 bg-brand-blue"
                      : "w-2.5 bg-slate-300"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Previous Community"
              onClick={prevSlide}
              className="w-10 h-10 rounded-xl border border-slate-200 hover:bg-brand-blue hover:text-white hover:border-brand-blue flex items-center justify-center transition"
            >
              <i className="fa-solid fa-chevron-left" />
            </button>
            <button
              type="button"
              aria-label="Next Community"
              onClick={nextSlide}
              className="w-10 h-10 rounded-xl border border-slate-200 hover:bg-brand-blue hover:text-white hover:border-brand-blue flex items-center justify-center transition"
            >
              <i className="fa-solid fa-chevron-right" />
            </button>
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {COMMUNITIES.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block group rounded-2xl p-6 transition-all duration-300 hover:shadow-lg ${
                activeSlide === index ? item.activeCardClass : item.idleCardClass
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${item.badgeClass}`}
                >
                  {item.badge}
                </span>
                <i
                  className={`fa-solid fa-arrow-up-right-from-square ${item.iconClass} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition`}
                />
              </div>

              <h3
                className={`font-heading text-xl font-extrabold text-brand-dark ${item.titleHoverClass} transition`}
              >
                {item.title}
              </h3>

              <p className="text-sm text-slate-600 mt-2 line-clamp-3">
                {item.description}
              </p>

              <div className="mt-4 pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs font-semibold text-slate-700">
                <span>
                  <i className={`fa-solid fa-users ${item.iconClass} mr-1.5`} />
                  {item.footerLabel}
                </span>
                <span className={`${item.linkClass} font-bold`}>
                  Explore Profile →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
