"use client";

import { useState } from "react";
import Link from "next/link";

const FAQS = [
  {
    question:
      "Who created Kokan Community Pakistan and who can apply for membership?",
    answer:
      "Kokan Community Pakistan is a welfare community created by Kokan Help Foundation (KCP). Even though our wider community includes smaller groups such as Bahadurabad Kokan, Kokan Sahara, and others, anyone belonging to any of these communities—or any deserving family in need—can apply once through our platform.",
  },
  {
    question: "What discounts are included in the Privilege Discount Card?",
    answer:
      "Approved cardholders receive verified concessions at partner schools, colleges, and universities (for student tuition relief), along with discounted consultations, diagnostic lab tests, medicines, and medical procedures at partner hospitals and clinics.",
  },
  {
    question: "How do I apply for the Discount Card?",
    answer:
      "You simply submit the online application form on our Privilege Card page with your personal details, contact information, residential address, and a clear passport-size photograph. Our admin team reviews and verifies your application before issuing your official card.",
  },
  {
    question:
      "Do I need to apply separately through Bahadurabad Kokan or Kokan Sahara?",
    answer:
      "No. Whether your family belongs to Kokan Help Foundation, Bahadurabad Kokan, Kokan Sahara, or another local community, one single application on this website covers your Discount Card and welfare verification.",
  },
  {
    question:
      "How does Kokan Help Foundation support needy families with ration and essential items?",
    answer:
      "KCP maintains a dedicated ration and food-security program for low-income households, widows, daily-wage earners, and senior citizens. After discreet verification, deserving families receive monthly ration packs, essential household items, and seasonal Ramadan food hampers with complete respect and privacy.",
  },
  {
    question:
      "What other humanitarian and educational services does KCP provide?",
    answer:
      "Alongside the Discount Card and ration drives, Kokan Help Foundation provides emergency ambulance transport, urgent medical supplies, emergency financial relief, dignified burial (Kafan & Dafan) services, and skill development through our IT and English Language Institute.",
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
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-brand-blue text-xs font-bold uppercase tracking-wider">
            Frequently Asked Questions
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark mt-3">
            Clear Answers on Discount Cards &amp; Welfare Support
          </h2>
          <p className="text-slate-600 mt-2.5 text-sm sm:text-base">
            Click any question below to view how Kokan Help Foundation&apos;s
            new community platform serves members across all communities.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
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
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/privilege-card"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-blue hover:bg-brand-navy text-white font-bold text-sm shadow transition"
          >
            <i className="fa-solid fa-id-card-clip" />
            <span>Apply for Your Privilege Discount Card</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
