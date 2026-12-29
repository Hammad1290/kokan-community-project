import Link from "next/link";
import Image from "next/image";
import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";

export const metadata = {
  title: "Kokan Help Foundation (KHF) | Kokan Community Pakistan",
  description:
    "Kokan Help Foundation (KHF) — the founding community that started Kokan Community Pakistan (KCP) and initiated the Family Support Discount Card.",
};

// Dynamic KHF profile details — replace officeImage with the actual KHF office photo anytime.
const KHF_PROFILE = {
  badge: "Founding Organization • Initiator of KCP",
  name: "Kokan Help Foundation (KHF)",
  heroSubtitle:
    "The community where our journey began. Kokan Help Foundation started Kokan Community Pakistan (KCP) to invite area-wise Kokani communities across Pakistan onto one collaborative platform.",
  contactLine:
    "Al Raheem Arcade, Sector 10, North Karachi • 0330-2262264 / 0333-3559144",
  officeImage: "/images/1st.png",
  officeImageAlt: "Kokan Help Foundation office representation",
  officeCaption: "Kokan Help Foundation — Representative Office",
  introHeading: "Starting a Shared Platform for Every Community",
  introParagraphs: [
    "Originating from Manora, Kokani communities across Pakistan grew area-wise — each working in its own neighborhood to help poor and needy families. Kokan Help Foundation (KHF) launched Kokan Community Pakistan (KCP) so that all willing communities can contribute together through one welcoming platform.",
    "Our first initiated service under KCP is the Family Support Discount Card. With Al-Kawthar University officially signed as our first university partner, we are now working to add schools, laboratories, medical stores, and more services in the future.",
  ],
  highlights: [
    {
      id: "initiator",
      icon: "fa-flag",
      badge: "Origin",
      title: "Initiated KCP",
      text: "KHF created Kokan Community Pakistan as a new open platform rather than a closed group — inviting other area-wise communities to join and contribute.",
    },
    {
      id: "family-card",
      icon: "fa-id-card-clip",
      badge: "Active",
      title: "Family Support Discount Card",
      text: "One card supports the entire family — if any member holds the card, any family member can use it at signed partners like Al-Kawthar University.",
    },
    {
      id: "growth",
      icon: "fa-seedling",
      badge: "Future",
      title: "Building Together",
      text: "Alongside schools, laboratories, and medical stores currently in progress, KCP welcomes more communities and future welfare initiatives.",
    },
  ],
};

// Dynamic navigation pills for communities
const COMMUNITY_TABS = [
  { label: "All Communities", href: "/communities", active: false },
  { label: "Kokan Help Foundation", href: "/communities/khf", active: true },
  {
    label: "Kokan Community Landhi",
    href: "/communities/landhi",
    active: false,
  },
];

// Dynamic KHF leadership team — edit names, photos, titles, or phone numbers here.
const KHF_LEADERSHIP = [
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

export default function Page() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        {/* Hero Section (single community representative office image shown below) */}
        <section className="bg-gradient-to-br from-brand-dark via-brand-navy to-brand-blue text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 mb-7">
              {COMMUNITY_TABS.map((tab) => (
                <Link
                  key={tab.href}
                  className={
                    tab.active
                      ? "rounded-full bg-amber-500 text-brand-dark font-bold px-4 py-2 text-sm"
                      : "rounded-full border border-white/30 px-4 py-2 text-sm hover:bg-white/10"
                  }
                  href={tab.href}
                >
                  {tab.label}
                </Link>
              ))}
            </div>
            <p className="text-amber-300 uppercase text-xs font-bold tracking-widest">
              {KHF_PROFILE.badge}
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-3">
              {KHF_PROFILE.name}
            </h1>
            <p className="text-blue-100 text-lg max-w-3xl leading-8 mt-5">
              {KHF_PROFILE.heroSubtitle}
            </p>
            <p className="text-sm text-blue-200 mt-5">
              {KHF_PROFILE.contactLine}
            </p>
          </div>
        </section>

        {/* Overview & Single Representative Office Image */}
       
<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
  <div className="grid lg:grid-cols-12 gap-10 items-center rounded-3xl bg-slate-50 border border-slate-200/80 p-6 sm:p-8 md:p-10">

    {/* Image - First on mobile */}
    <div className="lg:col-span-6 order-1 lg:order-2">
      <div className="rounded-2xl overflow-hidden shadow-card border border-slate-200 bg-white">
        <div className="relative w-full aspect-[16/10]">
          <Image
            src={KHF_PROFILE.officeImage}
            alt={KHF_PROFILE.officeImageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="px-5 py-4 border-t border-slate-100 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-brand-blue grid place-items-center shrink-0">
            <i className="fa-solid fa-building text-sm" />
          </div>
          <p className="text-sm font-bold text-brand-dark">
            {KHF_PROFILE.officeCaption}
          </p>
        </div>
      </div>
    </div>

    {/* Content - Second on mobile */}
    <div className="lg:col-span-6 space-y-4 order-2 lg:order-1">
      <p className="text-xs font-bold uppercase tracking-widest text-brand-royal">
        Founding Story
      </p>

      <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">
        {KHF_PROFILE.introHeading}
      </h2>

      {KHF_PROFILE.introParagraphs.map((paragraph, index) => (
        <p key={index} className="text-slate-600 leading-7">
          {paragraph}
        </p>
      ))}

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/privilege-card"
          className="px-5 py-3 rounded-xl bg-brand-blue hover:bg-brand-navy text-white font-bold text-sm transition"
        >
          Apply for Discount Card
        </Link>

        <Link
          href="/about"
          className="px-5 py-3 rounded-xl border border-slate-300 text-brand-dark hover:bg-white font-bold text-sm transition"
        >
          Read Our Full Story
        </Link>
      </div>
    </div>

  </div>

  {/* Highlights */}
  <div className="grid md:grid-cols-3 gap-7">
    {KHF_PROFILE.highlights.map((item) => (
      <div
        key={item.id}
        className="rounded-3xl border border-slate-200 bg-white p-7 shadow-card"
      >
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-brand-blue grid place-items-center text-xl">
            <i className={`fa-solid ${item.icon}`} />
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
            {item.badge}
          </span>
        </div>

        <h2 className="text-xl font-extrabold text-brand-dark">
          {item.title}
        </h2>

        <p className="text-sm text-slate-600 leading-7 mt-3">
          {item.text}
        </p>
      </div>
    ))}
  </div>
</section>


        {/* Dynamic KHF Leadership Cards */}
       {/*  <section className="relative py-20 lg:py-24 bg-slate-50 overflow-hidden border-t border-slate-200">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest mb-5">
                  <span className="w-2 h-2 bg-amber-500 rounded-full" />
                  KHF Leadership
                </div>
                <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
                  Kokan Help Foundation
                  <span className="block text-blue-700 mt-1">
                    Core Team &amp; Admins
                  </span>
                </h2>
                <p className="text-slate-500 mt-4 max-w-xl text-sm sm:text-base leading-relaxed">
                  Meet the founding team coordinating Kokan Community Pakistan
                  and welcoming new communities.
                </p>
              </div>

              <Link
                href="/members"
                className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-slate-900/10 transition-all duration-300 hover:-translate-y-1"
              >
                View Full Directory
                <i className="fa-solid fa-arrow-right text-xs" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {KHF_LEADERSHIP.map((member) => (
                <div
                  key={member.id}
                  className={`group bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-xl ${member.hoverBorderClass} transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className="flex items-center gap-4">
                    <div className="relative shrink-0">
                      {member.photo ? (
                        <Image
                          src={member.photo}
                          alt={member.name}
                          width={80}
                          height={80}
                          className="w-16 h-16 rounded-2xl object-cover object-top shadow-md"
                        />
                      ) : (
                        <div
                          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.avatarGradient} flex items-center justify-center text-white text-xl font-extrabold shadow-md`}
                        >
                          {member.initials}
                        </div>
                      )}
                      <span
                        className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center"
                        title="Verified"
                      >
                        <i className="fa-solid fa-check text-[9px] text-white" />
                      </span>
                    </div>

                    <div className="min-w-0">
                      <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full mb-1.5">
                        {member.badge}
                      </span>
                      <h3 className="font-heading text-lg font-extrabold text-slate-900 truncate">
                        {member.name}
                      </h3>
                      <p className="text-xs text-slate-500 truncate">
                        {member.title}
                      </p>
                    </div>
                  </div>

                  <a
                    href={`tel:${member.phone.replace(/[^0-9+]/g, "")}`}
                    className={`mt-6 flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/70 ${member.hoverBgClass} transition-colors duration-200`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-white text-emerald-600 shadow-sm border border-slate-100 flex items-center justify-center shrink-0">
                        <i className="fa-solid fa-phone text-xs" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold leading-none mb-1">
                          Phone Number
                        </p>
                        <p className="text-sm font-bold text-slate-800 tabular-nums">
                          {member.phone}
                        </p>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section> */}

        <section className="relative py-16 lg:py-20 bg-slate-50 overflow-hidden border-t border-slate-200">

  {/* Background decorations */}
  <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
  <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* Section heading */}
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">

      <div>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest mb-5">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          With Gratitude to Their Leadership
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          Kokan Help Foundation 
          <span className="block text-blue-700 mt-2">
            Administration Team
          </span>
        </h2>

        <p className="text-slate-500 mt-4 max-w-xl text-sm sm:text-base leading-relaxed">
          We sincerely appreciate the dedicated representatives of{" "}
          {KHF_PROFILE.name} supporting this partnership with
          Kokan Community Pakistan.
        </p>
      </div>

      <Link
        href="/contact"
        className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-slate-900/10 transition-all duration-300 hover:-translate-y-1"
      >
        Contact Admin Desk
        <i className="fa-solid fa-arrow-right text-xs" />
      </Link>

    </div>

    {/* Responsive administration profiles */}
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
      id="landhi-members-list"
    >
      {KHF_LEADERSHIP.map((member) => (

        <div
          key={member.id}
          className={`group relative bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl ${member.hoverBorderClass} transition-all duration-300 hover:-translate-y-1`}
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

      ))}
    </div>

  </div>
</section>
      </main>
      <Footer />
    </>
  );
}
