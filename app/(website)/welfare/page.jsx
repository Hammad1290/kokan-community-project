import Link from "next/link";
import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";
import ScrollReveal from "@/components/website/ScrollReveal";

export const metadata = {
  title: "Discount Card Services | Kokan Community Pakistan",
  description:
    "Explore the KCP Family Support Discount Card — signed with Al-Kawthar University, with schools, diagnostic laboratories, and medical stores coming soon.",
};

// Dynamic services data — add or update partner status and names here as agreements are signed.
const DISCOUNT_CARD_SERVICES = [
  {
    id: "university",
    category: "Higher Education",
    status: "Signed & Active",
    badgeClass: "bg-emerald-100 text-emerald-700",
    checkClass: "text-emerald-600",
    buttonClass: "bg-emerald-600 hover:bg-emerald-700",
    partnerLabel: "Partner: Al-Kawthar University",
    title: "University Discount — Al-Kawthar University",
    description:
      "Al-Kawthar University is our first officially signed university partner for the KCP Family Support Discount Card. Any eligible member of a cardholder's family can benefit using the family card.",
    points: [
      "Official signed partnership with Al-Kawthar University",
      "Family Support Card — valid for any family member",
    ],
    ctaLabel: "Apply for Family Discount Card",
    ctaHref: "/privilege-card",
  },
  {
    id: "schools",
    category: "Schools",
    status: "Coming Soon",
    badgeClass: "bg-blue-100 text-brand-blue",
    checkClass: "text-brand-blue",
    buttonClass: "bg-brand-blue hover:bg-brand-navy",
    partnerLabel: "Partners Being Finalized",
    title: "School Fee Discounts",
    description:
      "We are actively working on agreements with schools so families holding the KCP Discount Card can access educational concessions. Official school names will be published once agreements are signed.",
    points: [
      "Ongoing outreach to partner schools",
      "Will be covered under the same Family Support Card",
    ],
    ctaLabel: "Register Your School as a Partner",
    ctaHref: "/contact",
  },
  {
    id: "laboratories",
    category: "Diagnostics",
    status: "Coming Soon",
    badgeClass: "bg-amber-100 text-amber-800",
    checkClass: "text-amber-600",
    buttonClass: "bg-amber-600 hover:bg-amber-700",
    partnerLabel: "Partners Being Finalized",
    title: "Laboratory Test Discounts",
    description:
      "Our team is working to bring diagnostic laboratories onboard so any family member of a cardholder can receive concessions on laboratory tests. Names will be shared once signed.",
    points: [
      "Working on laboratory partnerships for families",
      "One card covers parents, spouse, and children",
    ],
    ctaLabel: "Partner as a Laboratory",
    ctaHref: "/contact",
  },
  {
    id: "medical-stores",
    category: "Pharmacy",
    status: "Coming Soon",
    badgeClass: "bg-indigo-100 text-indigo-800",
    checkClass: "text-indigo-600",
    buttonClass: "bg-brand-dark hover:bg-brand-blue",
    partnerLabel: "Partners Being Finalized",
    title: "Medical Store Discounts",
    description:
      "We are working on agreements with medical stores to help families save on essential medicines using the KCP Family Support Discount Card. Partner names will be announced upon signing.",
    points: [
      "Ongoing discussions with medical stores",
      "More community services planned for the future",
    ],
    ctaLabel: "Inquire or Partner With KCP",
    ctaHref: "/contact",
  },
];

export default function Page() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <section className="page-view py-16 bg-slate-50" id="view-services">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto">
              <span className="px-3.5 py-1.5 rounded-full bg-blue-100 text-brand-blue text-xs font-bold uppercase tracking-wider">
                Family Support Discount Card
              </span>
              <h1 className="font-heading text-4xl font-extrabold text-brand-dark mt-3">
                Current &amp; Upcoming Discount Card Services
              </h1>
              <p className="text-slate-600 mt-3 leading-relaxed">
                This is a <strong>Family Support Card</strong> — if any one
                member in a family has the card, any family member can use it
                for discounts. Currently,{" "}
                <strong>Al-Kawthar University</strong> has signed on as our
                first partner, while we are working to add schools,
                laboratories, medical stores, and more services in the future.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {DISCOUNT_CARD_SERVICES.map((service, index) => (
                <ScrollReveal key={service.id} delay={index * 0.08} className="h-full">
                <div
                  className="bg-white p-8 rounded-3xl shadow-card border border-slate-100 space-y-4 flex flex-col h-full"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${service.badgeClass}`}
                    >
                      {service.category} • {service.status}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      {service.partnerLabel}
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl font-extrabold text-brand-dark">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1">
                    {service.description}
                  </p>
                  <ul className="text-xs text-slate-700 space-y-2 pt-2">
                    {service.points.map((point) => (
                      <li key={point}>
                        <i
                          className={`fa-solid fa-check ${service.checkClass} mr-2`}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      href={service.ctaHref}
                      className={`inline-block px-5 py-2.5 rounded-xl text-white text-xs font-bold transition ${service.buttonClass}`}
                    >
                      {service.ctaLabel}
                    </Link>
                  </div>
                </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal>
            <div className="rounded-3xl bg-brand-navy text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                  Future Expansion
                </span>
                <h2 className="font-heading text-2xl font-extrabold">
                  More Services Will Be Added Over Time
                </h2>
                <p className="text-sm text-blue-100 leading-relaxed">
                  The Family Support Discount Card is our first initiative under
                  Kokan Community Pakistan. As more communities join us and more
                  institutions sign agreements, we will keep expanding the
                  services available to families.
                </p>
              </div>
              <Link
                href="/privilege-card"
                className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-brand-dark font-extrabold text-sm shrink-0 transition"
              >
                Apply Now →
              </Link>
            </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
