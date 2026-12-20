import Link from "next/link";
import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";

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
                href="/communities/foundation"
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
                href="/communities/sahara"
              >
                Kokan Sahara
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
                maintained a close-knit community identity rooted in hospitality,
                neighborly care, and shared heritage. Yet many households still
                faced challenges finding centralized support for university
                fees, hospital bills, or monthly household essentials.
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
      </main>
      <Footer />
    </>
  );
}
