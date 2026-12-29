"use client";

import { useState } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/website/ScrollReveal";

const FAQS = [
  {
    question:
      "Who started Kokan Community Pakistan (KCP) and how is it connected to KHF?",
    answer:
      "Kokan Community Pakistan (KCP) was initiated by Kokan Help Foundation (KHF). Our wider community in Pakistan originates from Manora and spread across different areas, where local communities work independently to support poor and needy families. KCP is a new shared platform inviting those communities to contribute together and serve families with the Family Support Discount Card.",
  },
  {
    question: "Which communities have joined Kokan Community Pakistan so far?",
    answer:
      "Right now, Kokan Community Landhi has officially joined Kokan Community Pakistan alongside our founding organization, Kokan Help Foundation (KHF). We warmly invite other area-wise Kokani communities across Pakistan to join the platform — every community that joins receives its own dedicated profile on KCP.",
  },
  {
    question: "How does the Family Support Discount Card work?",
    answer:
      "This is a Family Support Card — if any one member in a family holds the KCP Discount Card, any member of that family can use it to receive available discounts at our signed partner institutions.",
  },
  {
    question: "Which institutions currently accept the KCP Discount Card?",
    answer:
      "Currently, Al-Kawthar University is our officially signed university partner for the Discount Card. We are actively working on agreements with schools, diagnostic laboratories, and medical stores, and we will share those partner names as soon as they are signed.",
  },
  {
    question: "How do I apply for the Discount Card?",
    answer:
      "Simply submit the online application form on our Privilege Card page with your personal details, contact information, residential address, and a clear passport-size photograph. Our admin team reviews and verifies every application before issuing your card.",
  },
  {
    question: "Will more services be added in the future?",
    answer:
      "Yes. The Family Support Discount Card is our first initiated service under Kokan Community Pakistan. As our platform grows and more communities join, we plan to introduce additional community support services over time.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="py-20 bg-white border-t border-slate-100" id="faq">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-brand-blue text-xs font-bold uppercase tracking-wider">
            Frequently Asked Questions
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark mt-3">
            Clear Answers on the Family Support Discount Card
          </h2>
          <p className="text-slate-600 mt-2.5 text-sm sm:text-base">
            Learn how Kokan Community Pakistan works, who has joined so far, and
            how your family can benefit from our signed and upcoming partners.
          </p>
        </div>
        </ScrollReveal>

        <div className="space-y-4">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal key={item.question} delay={index * 0.06} yOffset={16}>
              <div
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "bg-blue-50/40 border-brand-blue/40 shadow-card"
                    : "bg-slate-50 border-slate-200/80 hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-sm transition ${
                        isOpen
                          ? "bg-brand-blue text-white"
                          : "bg-white text-brand-blue border border-slate-200"
                      }`}
                    >
                      <i className="fa-solid fa-circle-question" />
                    </span>
                    <span className="font-heading font-extrabold text-base sm:text-lg text-brand-dark leading-snug pt-0.5">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "bg-brand-blue text-white rotate-180"
                        : "bg-white text-slate-600 border border-slate-200"
                    }`}
                    aria-hidden="true"
                  >
                    <i className="fa-solid fa-chevron-down text-xs" />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 pl-[4.25rem]">
                    <div className="p-4 rounded-xl bg-white border border-slate-200/80 text-sm text-slate-600 leading-relaxed">
                      {item.answer}
                    </div>
                  </div>
                )}
              </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delay={0.1}>
        <div className="mt-10 text-center">
          <Link
            href="/privilege-card"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-blue hover:bg-brand-navy text-white font-bold text-sm shadow transition"
          >
            <i className="fa-solid fa-id-card-clip" />
            <span>Apply for Your Privilege Discount Card</span>
          </Link>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
