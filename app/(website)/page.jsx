import Link from "next/link";
import Image from "next/image";
import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Marquee from "@/components/website/layout/Marquee";
import Footer from "@/components/website/layout/Footer";
import FoundingCommunitiesSlider from "@/components/website/FoundingCommunitiesSlider";
import ProjectsShowcase from "@/components/website/ProjectsShowcase";
import FaqSection from "@/components/website/FaqSection";
import ScrollReveal from "@/components/website/ScrollReveal";

export const metadata = {
  title: "Kokan Community Pakistan | Started by Kokan Help Foundation (KHF)",
  description:
    "Kokan Community Pakistan (KCP) — started by Kokan Help Foundation (KHF), inviting area-wise communities across Pakistan to serve families with our Family Support Discount Card.",
};

// Dynamic homepage content — edit text, images, partners, or members here.
const HOME_IMAGES = {
  heroBg: "/images/hero-community.jpg",
  aboutMain: "/images/about-heritage.jpg",
  aboutInset: "/images/family-support.jpg",
  universityCard: "/images/university-partner.jpg",
  familyCardVisual: "/images/family-support.jpg",
};

const HOME_STATS = [
  {
    value: "KHF",
    label: "Started By Kokan Help Foundation",
    color: "text-white",
  },
  {
    value: "1 Card",
    label: "Valid for the Whole Family",
    color: "text-amber-400",
  },
  {
    value: "Active",
    label: "Al-Kawthar University Signed",
    color: "text-emerald-400",
  },
];

const PRESIDENT_INFO = {
  name: "Rizwan Saeed Bharday",
  initials: "RS",
  photo: "/members/rizwan-sayeed-edit.png", // Add a photo path (e.g. "/images/president.jpg") to display an image instead of initials
  badge: "President",
  subtitle: "Kokan Community Pakistan & Kokan Help Foundation (KHF)",
  description:
    "Originating from Manora, Kokani communities across Pakistan grew area-wise to help families in need. Under the leadership of Kokan Help Foundation (KHF), Kokan Community Pakistan (KCP) was launched to invite willing communities together and serve families with the Family Support Discount Card — beginning with Kokan Community Landhi joining our journey.",
  highlights: [
    {
      label: "First Initiative",
      value: "Family Support Discount Card",
      labelClass: "text-amber-300",
    },
    {
      label: "Initiated By",
      value: "Kokan Help Foundation (KHF)",
      labelClass: "text-emerald-300",
    },
    {
      label: "Signed University",
      value: "Al-Kawthar University",
      labelClass: "text-blue-200",
    },
  ],
};

const INVOLVEMENT_WAYS = [
  {
    id: "join-community",
    icon: "fa-users",
    iconBgClass: "bg-emerald-50 text-emerald-700",
    linkClass: "text-emerald-700 hover:text-emerald-900",
    title: "Bring Your Community",
    description:
      "Are you part of an area-wise Kokani community in Pakistan? Join KCP to receive your community profile and serve families together.",
    ctaLabel: "Join With Your Community",
    href: "/contact",
  },
  {
    id: "education-partner",
    icon: "fa-graduation-cap",
    iconBgClass: "bg-blue-50 text-brand-blue",
    linkClass: "text-brand-blue hover:text-brand-navy",
    title: "Schools & Universities",
    description:
      "Al-Kawthar University has already signed with us. Schools and educational institutes interested in supporting families are welcome to partner.",
    ctaLabel: "Partner With Education Desk",
    href: "/contact",
  },
  {
    id: "health-partner",
    icon: "fa-flask-vial",
    iconBgClass: "bg-amber-50 text-amber-700",
    linkClass: "text-amber-700 hover:text-amber-900",
    title: "Labs & Medical Stores",
    description:
      "We are actively expanding our Discount Card panel to include diagnostic laboratories and medical stores for cardholder families.",
    ctaLabel: "Become a Discount Partner",
    href: "/contact",
  },
];

const SERVICE_CARDS = [
  {
    id: "university-signed",
    image: HOME_IMAGES.universityCard,
    imageAlt:
      "University campus representing Al-Kawthar University partnership",
    badge: "Signed & Active",
    badgeBgClass: "bg-emerald-600",
    icon: "fa-graduation-cap",
    iconWrapClass: "bg-emerald-50 text-emerald-700",
    title: "Al-Kawthar University",
    description:
      "Our first officially signed university partner accepting the KCP Family Support Discount Card. Any eligible family member can benefit using the family card.",
    footerText: "University Partner",
    footerClass: "text-emerald-700",
    ctaLabel: "Apply Now",
    href: "/privilege-card",
  },
  {
    id: "family-coverage",
    image: HOME_IMAGES.familyCardVisual,
    imageAlt:
      "Multi-generational Pakistani family covered by one discount card",
    badge: "Family Support",
    badgeBgClass: "bg-brand-blue",
    icon: "fa-people-roof",
    iconWrapClass: "bg-blue-50 text-brand-blue",
    title: "One Card for the Whole Family",
    description:
      "This is a Family Support Card — if any one member in a family holds the card, any member of that family can use it to access discounts at signed partners.",
    footerText: "Whole Family Eligible",
    footerClass: "text-brand-blue",
    ctaLabel: "Get Card",
    href: "/privilege-card",
  },
  {
    id: "upcoming-services",
    image: HOME_IMAGES.aboutMain,
    imageAlt: "Community growth representing upcoming discount card categories",
    badge: "In Progress",
    badgeBgClass: "bg-amber-600",
    icon: "fa-handshake-angle",
    iconWrapClass: "bg-amber-50 text-amber-700",
    title: "Schools, Labs & Medical Stores",
    description:
      "We are actively working on agreements with schools, diagnostic laboratories, and medical stores. Official partner names will be announced as agreements are signed.",
    footerText: "Coming Soon",
    footerClass: "text-amber-700",
    ctaLabel: "See Roadmap",
    href: "/welfare",
  },
];

const CARD_BENEFIT_TILES = [
  {
    icon: "fa-building-columns",
    iconClass: "text-emerald-400",
    title: "Al-Kawthar University",
    text: "Our signed university partner currently accepting the Family Support Discount Card.",
  },
  {
    icon: "fa-school",
    iconClass: "text-blue-300",
    title: "Schools (In Progress)",
    text: "Outreach underway to add school discount partnerships for community families.",
  },
  {
    icon: "fa-flask",
    iconClass: "text-amber-400",
    title: "Laboratories (In Progress)",
    text: "Working on agreements with diagnostic laboratories for cardholder families.",
  },
  {
    icon: "fa-pills",
    iconClass: "text-rose-400",
    title: "Medical Stores (In Progress)",
    text: "Building partnerships with medical stores, with more services planned ahead.",
  },
];

const CARD_STEPS = [
  {
    step: "1",
    color: "bg-brand-royal text-white",
    title: "Submit Online Form",
    text: "Fill in your details & upload your photo.",
  },
  {
    step: "2",
    color: "bg-amber-500 text-brand-dark",
    title: "KCP Admin Verification",
    text: "Our admins review & verify your request.",
  },
  {
    step: "3",
    color: "bg-emerald-500 text-white",
    title: "Card Ready for Family",
    text: "Any family member can use it at signed partners.",
  },
];

const PARTNER_PILLS = [
  "Al-Kawthar University (Signed)",
  "Schools (Coming Soon)",
  "Laboratories (Coming Soon)",
  "Medical Stores (Coming Soon)",
];

const TEAM_PREVIEW = [
  {
    id: "rizwan-bharday",
    name: "Rizwan Saeed Bharday",
    initials: "RS",
    photo: "/members/rizwan-sayeed-edit.png",
    badge: "President",
    title: "President • KCP & Kokan Help Foundation",
    phone: "+966-534192406",
    avatarGradient: "from-brand-navy to-brand-blue",
    hoverBorderClass: "hover:border-amber-300 hover:shadow-amber-900/5",
    hoverBgClass: "group-hover:bg-amber-50/70 group-hover:border-amber-200",
  },
  {
    id: "Abdul-Majeed",
    name: "Abdul Majeed Palnak",
    initials: "SM",
    photo: "/members/abdul-majeed-png.png",
    badge: "Core Admin",
    title: "Card Verification & Operations",
    phone: "0330-2262264",
    avatarGradient: "from-blue-600 to-blue-900",
    hoverBorderClass: "hover:border-blue-300 hover:shadow-blue-900/5",
    hoverBgClass: "group-hover:bg-blue-50/70 group-hover:border-blue-200",
  },
  {
    id: "Nadeem-Ahmed",
    name: "Nadeem Ahmed",
    initials: "TP",
    photo: "/members/nadeem-png-edit.jpg",
    badge: "Core Admin",
    title: "Partner Coordination & Outreach",
    phone: "0333-3353554",
    avatarGradient: "from-emerald-600 to-emerald-900",
    hoverBorderClass: "hover:border-emerald-300 hover:shadow-emerald-900/5",
    hoverBgClass: "group-hover:bg-emerald-50/70 group-hover:border-emerald-200",
  },
];

const CORE_VALUES = [
  {
    id: "open",
    icon: "fa-handshake-angle",
    iconClass: "bg-blue-100 text-brand-blue",
    title: "Open to Communities",
    text: "Started by KHF and joined by Kokan Community Landhi — inviting more communities to join and contribute.",
  },
  {
    id: "family",
    icon: "fa-id-card",
    iconClass: "bg-emerald-100 text-emerald-700",
    title: "Family Support Card",
    text: "One card helps the whole family — any family member can use it at signed partners like Al-Kawthar University.",
  },
];

export default function Page() {
  return (
    <>
      <TopBar />
      <Header />

      {/* Hero Section */}
      <section className="relative bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={HOME_IMAGES.heroBg}
            alt="Kokan Community Pakistan solidarity"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-navy/90 to-brand-blue/65" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:pt-12 lg:pb-20">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-xs sm:text-sm font-semibold text-blue-200">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>
                  Started by Kokan Help Foundation (KHF) • Open to All
                  Communities
                </span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
                Together We Care.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-amber-300">
                  One Platform. A Stronger Future.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                <strong>Kokan Help Foundation (KHF)</strong> has started{" "}
                <strong>Kokan Community Pakistan (KCP)</strong> — a new platform
                welcoming area-wise Kokani communities across Pakistan to
                contribute together. Our first initiated service is the{" "}
                <strong>Family Support Discount Card</strong> — valid for any
                member of a cardholder&apos;s family.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/privilege-card"
                  className="px-7 py-4 rounded-xl bg-brand-royal hover:bg-blue-600 text-white font-bold text-sm sm:text-base shadow-xl shadow-blue-900/40 transition flex items-center gap-2.5"
                >
                  <i className="fa-solid fa-id-card-clip text-lg" />
                  <span>Apply For Discount Card</span>
                </Link>

                <Link
                  href="/welfare"
                  className="px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm sm:text-base backdrop-blur-sm transition flex items-center gap-2"
                >
                  <span>Explore Card Services</span>
                  <i className="fa-solid fa-arrow-right" />
                </Link>
              </div>

              <div className="pt-6 border-t border-white/15 grid grid-cols-3 gap-4 max-w-lg">
                {HOME_STATS.map((stat) => (
                  <div key={stat.label}>
                    <div
                      className={`text-2xl sm:text-3xl font-extrabold ${stat.color}`}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs text-blue-200">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    Official KCP Family Support Card
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30">
                    Active
                  </span>
                </div>

                {/* Actual Discount Card Images */}
                <div className="relative overflow-hidden rounded-2xl shadow-xl border border-white/20 w-full">
                  <style>{`
                    @keyframes cardBackFade {
                      0%, 45% { opacity: 0; }
                      50%, 95% { opacity: 1; }
                      100% { opacity: 0; }
                    }
                    .card-back-fade {
                      animation: cardBackFade 6s ease-in-out infinite;
                    }
                  `}</style>
                  <img
                    src="/card_front.png"
                    alt="Kokan Community Pakistan Discount Card - Front"
                    className="w-full h-auto object-contain block"
                  />
                  <img
                    src="/card_back.png"
                    alt="Kokan Community Pakistan Discount Card - Back"
                    className="card-back-fade absolute inset-0 w-full h-auto object-contain block"
                  />
                </div>

                <div className="space-y-3 text-sm text-slate-200">
                  <div className="flex items-center gap-3">
                    <i className="fa-solid fa-circle-check text-emerald-400" />
                    <span>
                      <strong>Al-Kawthar University</strong> — Signed Partner
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="fa-solid fa-circle-check text-emerald-400" />
                    <span>
                      <strong>Family Support Card</strong> — Usable by any
                      family member
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="fa-solid fa-clock text-amber-300" />
                    <span>
                      <strong>Coming Soon:</strong> Schools, Labs &amp; Medical
                      Stores
                    </span>
                  </div>
                </div>

                <Link
                  href="/privilege-card"
                  className="block text-center w-full py-3.5 rounded-xl bg-white text-brand-navy hover:bg-blue-50 font-extrabold text-sm transition shadow-md"
                >
                  Submit Discount Card Form →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FoundingCommunitiesSlider />

      <Marquee />

      {/* About KCP Summary */}
      <section className="py-20 lg:py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative">
              <ScrollReveal>
              <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src={HOME_IMAGES.aboutMain}
                  alt="Coastal heritage inspired by Manora roots"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="hidden sm:block absolute -bottom-8 -right-6 w-64 h-44 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src={HOME_IMAGES.aboutInset}
                  alt="Pakistani family representing family support card"
                  fill
                  sizes="256px"
                  className="object-cover"
                />
              </div>

              <div className="absolute top-6 -left-4 sm:-left-6 bg-brand-navy text-white p-5 rounded-2xl shadow-xl border border-blue-400/30">
                <div className="font-heading text-3xl font-extrabold text-amber-400">
                  KCP
                </div>
                <div className="text-xs font-semibold text-blue-100 mt-1">
                  Started by KHF
                  <br />
                  Open to All
                </div>
              </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6 space-y-6 lg:pl-6">
              <ScrollReveal delay={0.1}>
              <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-brand-blue text-xs font-bold uppercase tracking-wider">
                <i className="fa-solid fa-handshake-angle" />
                <span>About Kokan Community Pakistan</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark leading-tight">
                From Manora Roots to a Welcoming Platform Across Pakistan
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Our community originated from <strong>Manora</strong> and spread
                across different areas of Pakistan, where local communities work
                area-wise to support needy families. Born out of{" "}
                <strong>Kokan Help Foundation (KHF)</strong>, we launched{" "}
                <strong>Kokan Community Pakistan (KCP)</strong> to invite other
                communities to contribute together.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Right now, <strong>Kokan Community Landhi</strong> has joined
                our mission alongside KHF. Whenever another community joins KCP,
                we create its profile and recognize its role as we expand our
                services for families.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {CORE_VALUES.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3.5"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl ${item.iconClass} flex items-center justify-center shrink-0`}
                    >
                      <i className={`fa-solid ${item.icon}`} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-dark text-sm">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="px-6 py-3.5 rounded-xl bg-brand-dark hover:bg-brand-blue text-white font-bold text-sm transition"
                >
                  Read More About KCP
                </Link>
                <Link
                  href="/privilege-card"
                  className="px-6 py-3.5 rounded-xl border border-slate-300 hover:border-brand-blue text-brand-dark font-bold text-sm transition"
                >
                  Apply for Discount Card
                </Link>
              </div>
              </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* President & Initiative Vision */}
      {/*  <section className="relative py-10 lg:py-12 bg-gradient-to-br from-brand-navy via-brand-blue to-brand-dark text-white overflow-hidden">
      
        <div className="absolute inset-0 opacity-[0.07] bg-grid-pattern pointer-events-none" />
        <div className="absolute -top-32 -right-24 w-80 h-80 rounded-full border border-white/10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
         
            <div className="lg:col-span-4">
              <div className="relative max-w-sm mx-auto lg:max-w-none">
                <div className="absolute -inset-2 rounded-[2rem] bg-amber-400/15 blur-xl" />

                <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-[1.75rem] p-2.5 shadow-2xl">
                 
                  <div className="relative h-[300px] sm:h-[320px] lg:h-[330px] w-full rounded-[1.35rem] overflow-hidden border border-amber-400/40 bg-brand-dark">
                    {PRESIDENT_INFO.photo ? (
                      <Image
                        src={PRESIDENT_INFO.photo}
                        alt={PRESIDENT_INFO.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-blue to-brand-dark">
                        <div className="w-24 h-24 rounded-2xl bg-amber-400 text-brand-dark font-heading font-extrabold text-4xl flex items-center justify-center shadow-2xl">
                          {PRESIDENT_INFO.initials}
                        </div>
                      </div>
                    )}

                 
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/15 to-transparent" />

                    <div className="absolute bottom-0 left-0 w-full p-4 sm:p-5 z-10">
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-400 text-brand-dark text-[10px] font-extrabold uppercase tracking-widest shadow-lg">
                        <i className="fa-solid fa-award" />
                        {PRESIDENT_INFO.badge}
                      </span>

                      <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-white mt-3 leading-tight">
                        {PRESIDENT_INFO.name}
                      </h3>

                      <p className="text-xs sm:text-sm text-blue-200 mt-1.5 font-semibold">
                        {PRESIDENT_INFO.subtitle}
                      </p>

                      <div className="w-10 h-1 rounded-full bg-amber-400 mt-3" />
                    </div>

                  
                    <div className="absolute top-3 right-3 w-10 h-10 rounded-xl border border-white/30 bg-white/10 backdrop-blur-md flex items-center justify-center">
                      <i className="fa-solid fa-crown text-amber-300" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

          
            <div className="lg:col-span-8 space-y-4">
            
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex-1">
                  <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-amber-300 mb-3">
                    <span className="w-2 h-2 bg-amber-400 rounded-full" />
                    Leadership &amp; Initiative Vision
                  </span>

                  <h2 className="font-heading text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-tight">
                    Uniting Communities
                    <span className="block text-amber-300 mt-1">
                      Starting With One Family Support Card
                    </span>
                  </h2>
                </div>

                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-brand-dark font-extrabold text-xs shadow-lg transition-all duration-300 hover:-translate-y-1 shrink-0"
                >
                  Read Our Story
                  <i className="fa-solid fa-arrow-right text-xs" />
                </Link>
              </div>

            
              <div className="flex items-center gap-2">
                <div className="w-10 h-1 rounded-full bg-amber-400" />
                <div className="w-2 h-1 rounded-full bg-white/40" />
                <div className="w-2 h-1 rounded-full bg-white/20" />
              </div>

           
              <div className="bg-white/[0.06] backdrop-blur-sm border border-white/10 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-400/15 border border-amber-400/20 flex items-center justify-center shrink-0">
                    <i className="fa-solid fa-lightbulb text-amber-300 text-sm" />
                  </div>

                  <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                    {PRESIDENT_INFO.description}
                  </p>
                </div>
              </div>

              {/* Leadership Highlights 
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <i className="fa-solid fa-star text-amber-300 text-[10px]" />
                  <h3 className="text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-blue-200">
                    Our Leadership Priorities
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {PRESIDENT_INFO.highlights.map((item, index) => (
                    <div
                      key={item.label}
                      className="group relative bg-white/[0.08] hover:bg-white/[0.14] backdrop-blur-md border border-white/15 hover:border-amber-300/40 rounded-xl p-3.5 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[9px] font-extrabold text-blue-200 uppercase tracking-widest">
                          Priority 0{index + 1}
                        </span>

                        <i className="fa-solid fa-arrow-up-right-from-square text-[9px] text-amber-300 opacity-60 group-hover:opacity-100 transition-opacity" />
                      </div>

                      <div
                        className={`text-xs font-extrabold ${item.labelClass}`}
                      >
                        {item.label}
                      </div>

                      <div className="text-white font-semibold text-xs mt-1 leading-relaxed">
                        {item.value}
                      </div>

                      <div className="w-7 h-0.5 bg-amber-400/70 rounded-full mt-3 group-hover:w-12 transition-all duration-300" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom accent 
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-70" />
      </section> */}

      {/* Flagship Discount Card Showcase */}
      <section className="py-20 lg:py-24 bg-brand-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-grid-pattern" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <ScrollReveal>
              <div className="space-y-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-wider">
                <i className="fa-solid fa-star" />
                <span>Flagship KCP Initiative</span>
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                Kokan Community Pakistan{" "}
                <span className="text-amber-400">
                  Family Support Discount Card
                </span>
              </h2>
              <p className="text-blue-100 text-base sm:text-lg leading-relaxed">
                Designed as a <strong>Family Support Card</strong>: if any one
                member in a family holds the card, any member of that family can
                use it to receive discounts. Apply online once and stay updated
                as new partners join our network.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {CARD_BENEFIT_TILES.map((tile) => (
                  <div
                    key={tile.title}
                    className="bg-white/10 border border-white/15 rounded-2xl p-4"
                  >
                    <div className="flex items-center gap-3 font-bold text-white">
                      <i
                        className={`fa-solid ${tile.icon} ${tile.iconClass} text-lg`}
                      />
                      <span>{tile.title}</span>
                    </div>
                    <p className="text-xs text-blue-200 mt-1.5">{tile.text}</p>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900/70 border border-white/15 rounded-2xl p-5 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-300">
                  How Card Application Works:
                </div>
                <div className="grid sm:grid-cols-3 gap-4 text-xs">
                  {CARD_STEPS.map((item) => (
                    <div key={item.step} className="flex items-start gap-2.5">
                      <span
                        className={`w-6 h-6 rounded-full ${item.color} font-bold flex items-center justify-center shrink-0`}
                      >
                        {item.step}
                      </span>
                      <div>
                        <strong className="text-white block">
                          {item.title}
                        </strong>
                        <span className="text-slate-300">{item.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/privilege-card"
                  className="px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-brand-dark font-extrabold text-base shadow-xl transition flex items-center gap-2.5"
                >
                  <i className="fa-solid fa-file-signature" />
                  <span>Apply for Discount Card</span>
                </Link>
                <Link
                  href="/welfare"
                  className="px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm transition"
                >
                  View Card Services
                </Link>
              </div>
              </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5">
              <ScrollReveal delay={0.12}>
              <div className="relative mx-auto max-w-md">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-amber-500 rounded-3xl blur-2xl opacity-30" />
                <div className="relative overflow-hidden rounded-3xl border border-white/25 shadow-privilege w-full">
                  <style>{`
                    .card-fade-wrapper:hover .card-back-fade {
                      animation-play-state: paused;
                    }
                  `}</style>
                  <div className="card-fade-wrapper relative">
                    <img
                      src="/card_front.png"
                      alt="Kokan Community Pakistan Discount Card - Front"
                      className="w-full h-auto object-contain block"
                    />
                    <img
                      src="/card_back.png"
                      alt="Kokan Community Pakistan Discount Card - Back"
                      className="card-back-fade absolute inset-0 w-full h-auto object-contain block"
                    />
                  </div>
                </div>

                <div className="mt-6 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 text-center">
                  <div className="text-xs text-blue-200 font-semibold mb-2">
                    Current &amp; Upcoming Discount Card Categories:
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 text-[11px] font-bold text-white">
                    {PARTNER_PILLS.map((pill) => (
                      <span
                        key={pill}
                        className="px-2.5 py-1 rounded-md bg-white/10"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Current & Upcoming Services */}
      <section className="relative py-16 lg:py-20 bg-slate-100 border-y border-slate-200/70 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section heading */}
          <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div className="max-w-4xl">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-brand-blue text-[10px] sm:text-xs font-extrabold uppercase tracking-widest">
                <i className="fa-solid fa-hand-holding-heart" />
                Our Services & Partnerships
              </span>

              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark mt-4 leading-tight">
                More Benefits for You
                <span className="block text-brand-blue mt-1">
                  After Creating Your Family Card
                </span>
              </h2>

              <p className="text-slate-600 mt-4 text-sm sm:text-base leading-relaxed max-w-2xl">
                Al-Kawthar University is our first signed partner, with schools,
                diagnostic laboratories, and medical stores actively in
                progress. Explore the services available and partnerships we are
                developing for our community.
              </p>
            </div>

            <Link
              href="/welfare"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-navy hover:bg-brand-blue text-white text-xs font-extrabold shadow-lg transition-all duration-300 hover:-translate-y-1 shrink-0"
            >
              Explore All Services
              <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
          </ScrollReveal>

          {/* Service Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CARDS.map((card, index) => (
              <ScrollReveal key={card.id} delay={index * 0.08} className="h-full">
              <div
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full"
              >
                {/* Image area */}
                <div className="relative h-56 sm:h-60 overflow-hidden bg-brand-navy">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/10 to-transparent" />

                  {/* Category badge */}
                  <div
                    className={`absolute top-4 left-4 px-3.5 py-2 rounded-full ${card.badgeBgClass} text-white text-[10px] sm:text-xs font-extrabold shadow-lg`}
                  >
                    {card.badge}
                  </div>

                  {/* Icon */}
                  <div
                    className={`absolute bottom-4 left-5 w-12 h-12 rounded-xl ${card.iconWrapClass} flex items-center justify-center text-xl border-2 border-white shadow-lg`}
                  >
                    <i className={`fa-solid ${card.icon}`} />
                  </div>

                  {/* Image corner decoration */}
                  <div className="absolute bottom-5 right-5 text-white/80 text-xs font-bold uppercase tracking-widest">
                    KCP Benefits
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <h3 className="font-heading text-lg sm:text-xl font-extrabold text-brand-dark leading-snug">
                    {card.title}
                  </h3>

                  <p className="text-sm text-slate-600 mt-3 leading-relaxed flex-1">
                    {card.description}
                  </p>

                  {/* Footer */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-2 text-[10px] sm:text-xs font-extrabold ${card.footerClass}`}
                    >
                      <span className="w-2 h-2 rounded-full bg-current" />
                      {card.footerText}
                    </span>

                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-2 text-xs font-extrabold text-brand-blue hover:text-brand-dark transition-colors"
                    >
                      {card.ctaLabel}
                      <i className="fa-solid fa-arrow-right transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Bottom information strip */}
          <ScrollReveal delay={0.1}>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-center bg-white border border-slate-200 rounded-2xl px-5 py-4 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
              <i className="fa-solid fa-circle-info" />
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              <span className="font-extrabold text-brand-dark">
                Our network is growing.
              </span>{" "}
              More service providers and community partnerships are being
              developed to expand benefits for KCP members.
            </p>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Get Involved */}
      <section className="relative py-24 bg-slate-50 bg-grid-pattern border-t border-slate-200/70 overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-brand-blue text-xs font-extrabold uppercase tracking-widest">
              <i className="fa-solid fa-handshake-angle" />
              Get Involved
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark mt-5 leading-tight">
              Be Part of Something
              <span className="text-brand-blue"> Bigger</span>
            </h2>

            <p className="text-slate-600 mt-5 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              Together, we can strengthen our community, create meaningful
              connections, and build opportunities for everyone.
            </p>

            <div className="w-16 h-1 bg-brand-blue rounded-full mx-auto mt-7" />
          </div>
          </ScrollReveal>

          {/* Involvement Cards */}
          <div className="grid md:grid-cols-3 gap-7 lg:gap-8">
            {INVOLVEMENT_WAYS.map((item, index) => (
              <ScrollReveal key={item.id} delay={index * 0.08} className="h-full">
              <div
                className="group relative bg-white rounded-3xl p-8 border border-slate-200/80 shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-500 flex flex-col overflow-hidden h-full"
              >
                {/* Top accent */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-blue to-blue-300 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                {/* Background decoration */}
                <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-blue-50 group-hover:bg-blue-100/70 transition-colors duration-500" />

                {/* Card content */}
                <div className="relative z-10 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-7">
                    <div
                      className={`w-16 h-16 rounded-2xl ${item.iconBgClass} flex items-center justify-center text-2xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                    >
                      <i className={`fa-solid ${item.icon}`} />
                    </div>

                    <span className="text-4xl font-heading font-extrabold  text-black transition-colors duration-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl lg:text-2xl font-extrabold text-brand-dark group-hover:text-brand-blue transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-600 mt-3 leading-7 flex-1">
                    {item.description}
                  </p>

                  {/* CTA */}
                  <div className="mt-8 pt-6 border-t border-slate-100">
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-3 text-sm font-extrabold ${item.linkClass} group/link`}
                    >
                      <span>{item.ctaLabel}</span>
                      <span className="w-8 h-8 rounded-full bg-blue-50 text-brand-blue flex items-center justify-center group-hover/link:bg-brand-blue group-hover/link:text-white group-hover/link:translate-x-1 transition-all duration-300">
                        <i className="fa-solid fa-arrow-right text-xs" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Bottom message */}
          <div className="mt-14 text-center">
            <p className="text-sm text-slate-500">
              <i className="fa-solid fa-heart text-brand-blue mr-2" />
              Stronger together. Building a connected Kokan community.
            </p>
          </div>
        </div>
      </section>

      <ProjectsShowcase />

      {/* Leadership & Participating Community Admins Preview */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="px-3.5 py-1.5 rounded-full bg-blue-100 text-brand-blue text-xs font-bold uppercase tracking-wider">
                Leadership &amp; Participating Admins
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark mt-3">
                People Behind KCP &amp; Kokan Community Landhi
              </h2>
              <p className="text-slate-600 mt-2">
                With appreciation to our president and the representatives of
                Kokan Community Landhi supporting this platform.
              </p>
            </div>
            <Link
              href="/members"
              className="px-6 py-3 rounded-xl bg-brand-blue hover:bg-brand-navy text-white font-bold text-sm transition self-start md:self-auto"
            >
              View Full Directory →
            </Link>
          </div>
          </ScrollReveal>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
            id="landhi-members-list"
          >
            {TEAM_PREVIEW.map((member, index) => (
              <ScrollReveal key={member.id} delay={index * 0.08} className="h-full">
              <div
                className={`group relative bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl ${member.hoverBorderClass} transition-all duration-300 hover:-translate-y-1 h-full`}
              >
                {/* Profile content */}
                <div className="relative flex flex-col items-center text-center px-4 sm:px-5 pt-7 pb-5">
                  {/* Larger profile image */}
                  <div className="relative mb-4">
                    <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-blue-400 to-indigo-500 opacity-20 blur-md group-hover:opacity-40 transition-opacity duration-500" />

                    {member.photo ? (
                      <Image
                        src={member.photo}
                        alt={member.name}
                        width={280}
                        height={280}
                        className="relative w-44 h-44 sm:w-44 sm:h-44 md:w-46 md:h-46 lg:w-44 lg:h-44 xl:w-48 xl:h-48 rounded-[1.5rem] object-cover object-top border-4 border-white shadow-xl shadow-blue-900/10 group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    ) : (
                      <div
                        className={`relative w-44 h-44 sm:w-44 sm:h-44 md:w-46 md:h-46 lg:w-44 lg:h-44 xl:w-48 xl:h-48 rounded-[1.5rem] bg-gradient-to-br ${member.avatarGradient} flex items-center justify-center text-white text-5xl font-extrabold border-4 border-white shadow-xl group-hover:scale-[1.03] transition-transform duration-500`}
                      >
                        {member.initials}
                      </div>
                    )}

                    {/* Verified badge */}
                    <span
                      className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full bg-emerald-500 border-4 border-white flex items-center justify-center shadow-md"
                      title="Verified Admin"
                    >
                      <i className="fa-solid fa-check text-xs text-white" />
                    </span>
                  </div>

                  {/* Role badge */}
                  <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-widest font-extrabold text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full mb-3">
                    <i className="fa-solid fa-shield-halved" />
                    {member.badge}
                  </span>

                  {/* Name */}
                  <h3 className="font-heading text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                    {member.name}
                  </h3>

                  {/* Designation */}
                  {/*   <p className="text-xs sm:text-sm text-slate-500 mt-1.5 font-medium">
                       {member.title}
                     </p> */}

                  {/* Divider */}
                  <div className="w-10 h-1 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 my-4" />

                  {/* Contact information */}
                  <a
                    className={`w-full flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/70 ${member.hoverBgClass} transition-all duration-300 group/phone`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-white text-emerald-600 shadow-sm border border-slate-100 flex items-center justify-center shrink-0 group-hover/phone:bg-emerald-500 group-hover/phone:text-white transition-colors">
                      <i className="fa-solid fa-phone text-xs" />
                    </div>

                    <div className="text-left min-w-0 flex-1">
                      <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold leading-none mb-1.5">
                        Contact Number
                      </p>

                      <p className="text-xs sm:text-sm font-extrabold text-slate-800 tabular-nums break-all">
                        {member.phone}
                      </p>
                    </div>

                    {/* <i className="fa-solid fa-arrow-up-right-from-square text-xs text-slate-400 group-hover/phone:text-blue-600 transition-colors shrink-0" /> */}
                  </a>
                </div>

                {/* Bottom accent */}
                <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />

      <Footer />
    </>
  );
}
