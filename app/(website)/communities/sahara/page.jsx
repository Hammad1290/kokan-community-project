import Link from "next/link";
import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";

export const metadata = {
  title: "Kokan Sahara | Kokan Community Pakistan",
  description:
    "Kokan Sahara — a caring community network whose members are included in Kokan Community Pakistan by Kokan Help Foundation.",
};

const PILLARS = [
  {
    icon: "fa-hands-holding-circle",
    badge: "Mutual Care",
    title: "A Culture of Standing Together",
    text: "True to its name, Kokan Sahara embodies community solidarity—neighbors checking in on elderly parents, widows, and young families.",
  },
  {
    icon: "fa-user-group",
    badge: "Youth & Volunteers",
    title: "Active Community Participation",
    text: "Community members from Kokan Sahara regularly refer deserving households and encourage youth to participate in positive social initiatives.",
  },
  {
    icon: "fa-graduation-cap",
    badge: "Shared Benefits",
    title: "School, University & Hospital Card",
    text: "Through Kokan Help Foundation's platform, Kokan Sahara members gain equal access to the Privilege Discount Card for education and healthcare.",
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
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1600&q=80"
              alt="Kokan Sahara community members"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-navy/90 to-emerald-900/75" />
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
                className="rounded-full border border-white/30 px-4 py-2 text-sm hover:bg-white/10"
                href="/communities/bahadurabad"
              >
                Bahadurabad Kokan
              </Link>
              <Link
                className="rounded-full bg-emerald-500 text-white font-bold px-4 py-2 text-sm"
                href="/communities/sahara"
              >
                Kokan Sahara
              </Link>
            </div>
            <p className="text-emerald-300 uppercase text-xs font-bold tracking-widest">
              Included Community • Family &amp; Social Solidarity
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-3">
              Kokan Sahara
            </h1>
            <p className="text-blue-100 text-lg max-w-3xl leading-8 mt-5">
              A recognized community circle built around mutual care and
              neighborly encouragement, now welcomed into Kokan Community
              Pakistan by Kokan Help Foundation.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 py-16 space-y-14">
          <div className="grid md:grid-cols-3 gap-7">
            {PILLARS.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-card"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 grid place-items-center text-xl">
                    <i className={`fa-solid ${item.icon}`} />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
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

          <div className="grid lg:grid-cols-12 gap-10 items-center rounded-3xl bg-slate-50 border border-slate-200/80 p-8 md:p-10">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                Open Door Access
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">
                Supporting Kokan Sahara Families Through KCP&apos;s Platform
              </h2>
              <p className="text-slate-600 leading-7">
                Because smaller community groups often do not have centralized
                card verification or wide institutional partnerships on their
                own, <strong>Kokan Help Foundation</strong> opened{" "}
                <strong>Kokan Community Pakistan</strong> to everyone.
              </p>
              <p className="text-slate-600 leading-7">
                Whether a family from Kokan Sahara needs tuition fee relief at
                schools and universities, hospital discounts, or confidential
                monthly ration packs, they can apply directly through this
                website.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/privilege-card"
                  className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
                >
                  Apply for Discount Card
                </Link>
                <Link
                  href="/contact"
                  className="px-5 py-3 rounded-xl border border-slate-300 text-brand-dark hover:bg-white font-bold text-sm"
                >
                  Refer a Needy Family
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-card border border-slate-200 bg-white">
                <img
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80"
                  alt="Community volunteers supporting families"
                  className="w-full h-56 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-bold text-brand-dark text-lg">
                    One Application. Full Welfare Care.
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-6">
                    Kokan Sahara residents only need to submit one form on our
                    Privilege Card page to be verified by KCP admins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
