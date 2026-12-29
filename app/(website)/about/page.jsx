import Link from "next/link";
import Image from "next/image";
import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";
import ScrollReveal from "@/components/website/ScrollReveal";

export const metadata = {
  title: "About Us | Kokan Community Pakistan",
  description:
    "How our community rooted in Manora grew across Pakistan, how Kokan Help Foundation (KHF) started Kokan Community Pakistan (KCP), and our Family Support Discount Card vision.",
};

// Dynamic About Us content — update story, images, milestones, or communities here.
const ABOUT_CONTENT = {
  heroBadge: "Our Story & Motive",
  heroTitle: "From Manora Roots to a Shared Platform for Every Community",
  heroSubtitle:
    "Kokan Help Foundation (KHF) started Kokan Community Pakistan (KCP) to invite area-wise Kokani communities across Pakistan to contribute together and support families through one unified platform.",
  heroImage: "/images/about-heritage.jpg",
  heroImageAlt: "Coastal heritage inspired by Manora Island in Karachi",
  storyBadge: "Where We Came From",
  storyHeading: "One Heritage, Scattered Across Pakistan — Working for Families",
  storyParagraphs: [
    "In Pakistan, our community originated from Manora and gradually spread across different cities and neighborhoods. As families settled in different areas, local communities formed area-wise to stand beside their neighbors and help poor and needy families through local efforts.",
    "The community in which this journey began is Kokan Help Foundation (KHF). With experience in community service, KHF realized how much stronger our collective impact becomes when independent communities have a shared platform to support one another.",
    "That vision led to Kokan Community Pakistan (KCP) — a new, welcoming organization that does not merge away anyone's local identity. Instead, we invite other area-wise communities to join us, contribute to welfare efforts, and serve families together.",
  ],
  storyImage: "/images/family-support.jpg",
  storyImageAlt: "Happy multi-generational Pakistani family representing family support",
  journeySteps: [
    {
      step: "01",
      title: "Originating From Manora",
      description:
        "Our community's roots began in Manora before families settled across different areas of Pakistan and formed local area-wise communities.",
    },
    {
      step: "02",
      title: "Founded by Kokan Help Foundation",
      description:
        "KHF initiated Kokan Community Pakistan (KCP) as a new shared organization to connect willing communities under one welfare platform.",
    },
    {
      step: "03",
      title: "Kokan Community Landhi Joined",
      description:
        "Kokan Community Landhi has joined KCP alongside KHF. Every community that joins receives its own profile and recognition here.",
    },
    {
      step: "04",
      title: "Family Support Discount Card",
      description:
        "Our first initiated service is a Family Support Card — if one family member holds it, any member of that family can use it for discounts.",
    },
  ],
  cardSectionBadge: "Our First Initiated Service",
  cardSectionHeading: "One Family Support Card — More Services Ahead",
  cardSectionText:
    "Through KCP, we aim to serve every community member in need starting with our Family Support Discount Card. One card covers the entire family, allowing any family member to avail discounts at signed partner institutions.",
  cardSectionImage: "/images/university-partner.jpg",
  cardSectionImageAlt: "University students on campus representing Al-Kawthar University partnership",
  cardHighlights: [
    {
      id: "university",
      icon: "fa-graduation-cap",
      status: "Signed Partner",
      statusClass: "bg-emerald-100 text-emerald-800",
      title: "Al-Kawthar University",
      text: "Our first officially signed university partner accepting the KCP Family Support Discount Card.",
    },
    {
      id: "schools",
      icon: "fa-school",
      status: "In Progress",
      statusClass: "bg-blue-100 text-brand-blue",
      title: "Partner Schools",
      text: "Discussions are underway to add school fee discount benefits under the card.",
    },
    {
      id: "labs",
      icon: "fa-flask",
      status: "In Progress",
      statusClass: "bg-amber-100 text-amber-800",
      title: "Diagnostic Laboratories",
      text: "Working to bring affordable laboratory test concessions for cardholder families.",
    },
    {
      id: "medical-stores",
      icon: "fa-pills",
      status: "In Progress",
      statusClass: "bg-indigo-100 text-indigo-800",
      title: "Medical Stores",
      text: "Actively working on agreements with medical stores so families can save on medicines.",
    },
  ],
  participatingCommunities: [
    {
      id: "khf",
      label: "Founding Organization",
      title: "Kokan Help Foundation (KHF)",
      description:
        "Initiated the KCP platform and leads coordination, card issuance, and partner outreach while inviting other communities to join.",
      href: "/communities/khf",
      borderClass: "border-amber-400",
      titleClass: "text-amber-300",
      linkText: "Explore KHF Profile →",
    },
    {
      id: "landhi",
      label: "Joined Community",
      title: "Kokan Community Landhi",
      description:
        "A valued participating community on KCP. We warmly welcome and appreciate their trust and support for this initiative.",
      href: "/communities/landhi",
      borderClass: "border-emerald-400",
      titleClass: "text-emerald-300",
      linkText: "View Welcome Profile →",
    },
    {
      id: "open-invite",
      label: "Open Invitation",
      title: "Your Community Is Welcome",
      description:
        "If your area-wise Kokani community would like to join KCP, we will create your community profile and work side by side to serve families.",
      href: "/contact",
      borderClass: "border-blue-400",
      titleClass: "text-blue-300",
      linkText: "Join KCP Today →",
    },
  ],
};

export default function Page() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        {/* Hero Banner */}
        <section className="relative bg-brand-dark text-white overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={ABOUT_CONTENT.heroImage}
              alt={ABOUT_CONTENT.heroImageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-navy/85 to-brand-blue/60" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
            <div className="max-w-3xl space-y-5">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-bold uppercase tracking-widest">
                {ABOUT_CONTENT.heroBadge}
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl font-extrabold leading-tight">
                {ABOUT_CONTENT.heroTitle}
              </h1>
              <p className="text-blue-100 text-base sm:text-lg leading-relaxed">
                {ABOUT_CONTENT.heroSubtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Manora Origin & KHF -> KCP Story */}
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <ScrollReveal>
                <div className="space-y-5">
                <span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-brand-blue text-xs font-bold uppercase tracking-wider">
                  {ABOUT_CONTENT.storyBadge}
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark leading-tight">
                  {ABOUT_CONTENT.storyHeading}
                </h2>
                {ABOUT_CONTENT.storyParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-slate-600 text-sm sm:text-base leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/privilege-card"
                    className="px-6 py-3 rounded-xl bg-brand-blue hover:bg-brand-navy text-white font-bold text-sm transition"
                  >
                    Apply for Discount Card
                  </Link>
                  <Link
                    href="/communities"
                    className="px-6 py-3 rounded-xl border border-slate-300 hover:border-brand-blue text-brand-dark font-bold text-sm transition"
                  >
                    View Communities
                  </Link>
                </div>
                </div>
                </ScrollReveal>
              </div>

              <div className="lg:col-span-6">
                <ScrollReveal delay={0.12}>
                <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
                  <div className="relative w-full aspect-[4/3]">
                    <Image
                      src={ABOUT_CONTENT.storyImage}
                      alt={ABOUT_CONTENT.storyImageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Journey Steps */}
        <section className="py-16 bg-slate-50 border-y border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
            <div className="max-w-2xl mb-10">
              <span className="px-3.5 py-1.5 rounded-full bg-blue-100 text-brand-blue text-xs font-bold uppercase tracking-wider">
                Our Journey
              </span>
              <h2 className="font-heading text-3xl font-extrabold text-brand-dark mt-3">
                How Kokan Community Pakistan Began
              </h2>
            </div>
            </ScrollReveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ABOUT_CONTENT.journeySteps.map((item, index) => (
                <ScrollReveal key={item.step} delay={index * 0.08} className="h-full">
                <div
                  className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card space-y-3 h-full"
                >
                  <span className="inline-flex w-11 h-11 rounded-2xl bg-brand-navy text-amber-300 font-heading font-extrabold items-center justify-center text-sm">
                    {item.step}
                  </span>
                  <h3 className="font-heading font-extrabold text-lg text-brand-dark">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Family Support Discount Card & Partners */}
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <ScrollReveal>
                <div className="rounded-3xl overflow-hidden shadow-card border border-slate-200 bg-white">
                  <div className="relative w-full aspect-[16/10]">
                    <Image
                      src={ABOUT_CONTENT.cardSectionImage}
                      alt={ABOUT_CONTENT.cardSectionImageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                      Signed University Partner
                    </span>
                    <h3 className="font-heading text-xl font-extrabold text-brand-dark">
                      Al-Kawthar University
                    </h3>
                    <p className="text-xs text-slate-600 leading-6">
                      More service categories and partner names will be added
                      as agreements are officially signed.
                    </p>
                  </div>
                </div>
                </ScrollReveal>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <ScrollReveal>
                <div>
                  <span className="px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider">
                    {ABOUT_CONTENT.cardSectionBadge}
                  </span>
                  <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark mt-3">
                    {ABOUT_CONTENT.cardSectionHeading}
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                    {ABOUT_CONTENT.cardSectionText}
                  </p>
                </div>
                </ScrollReveal>

                <div className="grid sm:grid-cols-2 gap-4">
                  {ABOUT_CONTENT.cardHighlights.map((item, index) => (
                    <ScrollReveal key={item.id} delay={index * 0.08} className="h-full">
                    <div
                      className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-2.5 h-full"
                    >
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-white text-brand-blue shadow-sm border border-slate-100 grid place-items-center">
                          <i className={`fa-solid ${item.icon}`} />
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${item.statusClass}`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <h3 className="font-heading font-extrabold text-base text-brand-dark">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Participating Communities & Open Invitation */}
        <section className="pb-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
            <div className="bg-brand-dark text-white rounded-3xl p-8 sm:p-12">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold mb-3">
                An Open Platform Inviting Communities Across Pakistan
              </h2>
              <p className="text-slate-300 text-sm sm:text-base max-w-3xl mb-8">
                Started by Kokan Help Foundation (KHF), KCP is welcoming other
                area-wise communities to join us step by step. Currently, Kokan
                Community Landhi is with us, and we look forward to welcoming
                more communities soon.
              </p>
              <div className="grid md:grid-cols-3 gap-8">
                {ABOUT_CONTENT.participatingCommunities.map((item) => (
                  <div
                    key={item.id}
                    className={`border-l-4 ${item.borderClass} pl-5 space-y-2`}
                  >
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                      {item.label}
                    </p>
                    <h4
                      className={`font-heading font-bold text-lg ${item.titleClass}`}
                    >
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                    <Link
                      href={item.href}
                      className="inline-block text-xs font-bold text-white underline pt-1"
                    >
                      {item.linkText}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
