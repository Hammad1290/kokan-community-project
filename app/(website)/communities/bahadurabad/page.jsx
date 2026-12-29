import Link from "next/link";
import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";
import Image from "next/image";

export const metadata = {
  title: "Bahadurabad Kokan | Kokan Community Pakistan",
  description:
    "Bahadurabad Kokan — a historic neighborhood community whose members are welcomed into Kokan Community Pakistan by Kokan Help Foundation.",
};

const HIGHLIGHTS = [
  {
    icon: "fa-mosque",
    title: "Neighborhood Roots & Heritage",
    body: "Generations of Kokani families settled around Bahadurabad, Sharfabad, and PECHS have built strong social bonds, cultural gatherings, and mutual respect.",
  },
  {
    icon: "fa-people-roof",
    title: "Extended Family Network",
    body: "From elders who preserved Konkani traditions to young professionals raising families in central Karachi, community ties remain deeply valued.",
  },
  {
    icon: "fa-id-card",
    title: "Direct Access to KCP Discount Card",
    body: "Residents belonging to Bahadurabad Kokan do not need a separate local registration—they can apply directly here for the KCP Privilege Discount Card.",
  },
  {
    icon: "fa-hand-holding-heart",
    title: "Connected to Essential Relief",
    body: "Deserving households in the neighborhood can confidentially reach Kokan Help Foundation for monthly ration kits, food aid, and hospital concessions.",
  },
];

export default function Page() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <section className="relative bg-brand-navy text-white py-20 overflow-hidden">
          <div className="absolute inset-0">
            <img
              className="w-full h-full object-cover opacity-30"
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=80"
              alt="Bahadurabad Kokan neighborhood community"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-navy/90 to-brand-blue/70" />
          <div className="relative max-w-7xl mx-auto px-4">
            <div className="flex flex-wrap gap-2 mb-7">
              <Link
                className="rounded-full border border-white/30 px-4 py-2 text-sm hover:bg-white/10"
                href="/communities"
              >
                All Communities
              </Link>
              <Link
                className="rounded-full border border-white/30 px-4 py-2 text-sm hover:bg-white/10"
                href="/communities/khf"
              >
                Kokan Help Foundation
              </Link>
              <Link
                className="rounded-full bg-white text-brand-navy font-bold px-4 py-2 text-sm"
                href="/communities/bahadurabad"
              >
                Bahadurabad Kokan
              </Link>
              <Link
                className="rounded-full border border-white/30 px-4 py-2 text-sm hover:bg-white/10"
                href="/communities/landhi"
              >
                Kokan Community Landhi
              </Link>
            </div>
            <p className="text-amber-300 uppercase text-xs font-bold tracking-widest">
              Included Community • Central Karachi
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-3">
              Bahadurabad Kokan
            </h1>
            <p className="text-blue-100 text-lg max-w-3xl leading-8 mt-5">
              One of Karachi&apos;s well-known Kokani neighborhood circles,
              whose families and community members are warmly included within
              Kokan Community Pakistan—created by Kokan Help Foundation.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 py-16 space-y-14">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-royal">
                About This Community Circle
              </p>
              <h2 className="text-3xl font-extrabold text-brand-dark">
                Neighborhood Identity Connected to One Larger Welfare Platform
              </h2>
              <p className="text-slate-600 leading-8">
                For decades, families in Bahadurabad and adjoining blocks have
                maintained a close-knit community identity rooted in
                hospitality, neighborly care, and shared heritage. Yet many
                households still faced challenges finding centralized support
                for university fees, hospital bills, or monthly household
                essentials.
              </p>
              <p className="text-slate-600 leading-8">
                Through <strong>Kokan Community Pakistan</strong>—created by{" "}
                <strong>Kokan Help Foundation</strong>—members from Bahadurabad
                Kokan can now register directly on a single platform to obtain
                the Privilege Discount Card and connect any deserving neighbor
                with ration and medical relief.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/privilege-card"
                  className="px-5 py-3 rounded-xl bg-brand-blue hover:bg-brand-navy text-white font-bold text-sm"
                >
                  Apply for Discount Card
                </Link>
                <Link
                  href="/welfare"
                  className="px-5 py-3 rounded-xl border border-slate-300 text-brand-dark hover:bg-slate-50 font-bold text-sm"
                >
                  View KCP Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-5">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-slate-50 border border-slate-200/80 p-6 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-100 text-brand-blue grid place-items-center text-lg">
                    <i className={`fa-solid ${item.icon}`} />
                  </div>
                  <h3 className="font-bold text-brand-dark text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-6">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-amber-50/70 border border-amber-200/70 p-8 md:p-10">
            <div className="max-w-2xl mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
                Simple 3-Step Access
              </p>
              <h3 className="text-2xl font-extrabold text-brand-dark mt-2">
                How Bahadurabad Kokan Members Use This Platform
              </h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div className="bg-white rounded-2xl p-5 border border-amber-100">
                <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 text-xs font-extrabold mb-3">
                  Step 01
                </span>
                <h4 className="font-bold text-brand-dark">
                  Submit Your Application
                </h4>
                <p className="text-slate-600 mt-1.5 leading-6">
                  Fill out the online Discount Card form with your details,
                  address, and passport photo.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-amber-100">
                <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 text-xs font-extrabold mb-3">
                  Step 02
                </span>
                <h4 className="font-bold text-brand-dark">
                  KCP Admin Verification
                </h4>
                <p className="text-slate-600 mt-1.5 leading-6">
                  Kokan Help Foundation&apos;s verification team reviews your
                  membership profile promptly.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-amber-100">
                <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 text-xs font-extrabold mb-3">
                  Step 03
                </span>
                <h4 className="font-bold text-brand-dark">
                  Unlock Card Discounts
                </h4>
                <p className="text-slate-600 mt-1.5 leading-6">
                  Use your card at partner schools, universities, and hospitals,
                  or refer needy families for ration aid.
                </p>
              </div>
            </div>
          </div>
        </section>

       <section className="relative py-20 lg:py-24 bg-slate-50 overflow-hidden border-t border-slate-200">
  {/* Background decoration */}
  <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
  <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* Section Header */}
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
      <div>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest mb-5">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          Our Leadership Team
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          Landhi Community
          <span className="block text-blue-700 mt-1">Administration Team</span>
        </h2>

        <p className="text-slate-500 mt-4 max-w-xl text-sm sm:text-base leading-relaxed">
          Meet the dedicated administrators committed to serving our
          community, supporting families, and coordinating assistance.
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

    {/* Admin Cards */}
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      id="home-members-preview"
    >

      {/* Admin 1 */}
      <div className="group bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 hover:border-blue-300 transition-all duration-300 hover:-translate-y-1">
        <div className="flex items-center gap-4">
         
<div className="relative shrink-0">
  <Image
    src="/images.jpg"
    alt="Ashfaq Chougle"
   width={80}
    height={80}
    className="w-20 h-20 rounded-2xl object-cover object-top shadow-md shadow-blue-900/15"
  />
  <span
    className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center"
    title="Verified Admin"
  >
    <i className="fa-solid fa-check text-[9px] text-white" />
  </span>
</div>

          <div className="min-w-0">
            <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full mb-1.5">
              Core Admin
            </span>
            <h3 className="font-heading text-lg font-extrabold text-slate-900 truncate">
              Ashfaq Chougle
            </h3>
            <p className="text-xs text-slate-500 truncate">
              Landhi Community Administration
            </p>
          </div>
        </div>

        {/* Clickable Contact Bar */}
        <a
         
          className="mt-6 flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/70 group-hover:bg-blue-50/70 group-hover:border-blue-200 transition-colors duration-200"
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
                0300-2021248
              </p>
            </div>
          </div>
          </a>
      </div>

      {/* Admin 2 */}
      <div className="group bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-xl hover:shadow-indigo-900/5 hover:border-indigo-300 transition-all duration-300 hover:-translate-y-1">
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-900 flex items-center justify-center text-white text-xl font-extrabold shadow-md shadow-indigo-900/15">
              WK
            </div>
            <span
              className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center"
              title="Verified Admin"
            >
              <i className="fa-solid fa-check text-[9px] text-white" />
            </span>
          </div>

          <div className="min-w-0">
            <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full mb-1.5">
              Core Admin
            </span>
            <h3 className="font-heading text-lg font-extrabold text-slate-900 truncate">
              Waseem Khot
            </h3>
            <p className="text-xs text-slate-500 truncate">
              Landhi Community Administration
            </p>
          </div>
        </div>

        {/* Clickable Contact Bar */}
        <a
         
          className="mt-6 flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/70 group-hover:bg-indigo-50/70 group-hover:border-indigo-200 transition-colors duration-200"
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
                0316-1061220
              </p>
            </div>
          </div>
           </a>
      </div>

      {/* Admin 3 */}
      <div className="group bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-xl hover:shadow-amber-900/5 hover:border-amber-300 transition-all duration-300 hover:-translate-y-1">
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-700 flex items-center justify-center text-white text-xl font-extrabold shadow-md shadow-orange-900/15">
              SB
            </div>
            <span
              className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center"
              title="Verified Admin"
            >
              <i className="fa-solid fa-check text-[9px] text-white" />
            </span>
          </div>

          <div className="min-w-0">
            <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full mb-1.5">
              Core Admin
            </span>
            <h3 className="font-heading text-lg font-extrabold text-slate-900 truncate">
              Shakeel Barger
            </h3>
            <p className="text-xs text-slate-500 truncate">
              Landhi Community Administration
            </p>
          </div>
        </div>

        {/* Clickable Contact Bar */}
        <a
        
          className="mt-6 flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/70 group-hover:bg-amber-50/70 group-hover:border-amber-200 transition-colors duration-200"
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
                0343-3089373
              </p>
            </div>
          </div>
        </a>
      </div>

    </div>
  </div>
</section>
      </main>
      <Footer />
    </>
  );
}
