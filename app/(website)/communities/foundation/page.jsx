import Link from "next/link";
import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";

export const metadata = {
  title: "Kokan Help Foundation | Kokan Community Pakistan",
  description:
    "Kokan Help Foundation (est. 2018) — founder of Kokan Community Pakistan, providing Discount Cards, monthly ration drives, ambulance service, education, and emergency relief.",
};

const KHF_SERVICES = [
  {
    icon: "fa-id-card-clip",
    color: "bg-blue-50 text-brand-blue",
    title: "Privilege Discount Card",
    desc: "One card for verified fee concessions at partner schools and universities, plus medical discounts at partner hospitals and diagnostic centers.",
  },
  {
    icon: "fa-box-open",
    color: "bg-amber-50 text-amber-700",
    title: "Monthly Ration Drives",
    desc: "Regular food and grocery ration packages delivered respectfully to deserving families, widows, and low-income households.",
  },
  {
    icon: "fa-truck-medical",
    color: "bg-rose-50 text-rose-600",
    title: "Ambulance & Medical Aid",
    desc: "Timely ambulance transportation and emergency medical supplies for patients facing urgent health crises.",
  },
  {
    icon: "fa-laptop-code",
    color: "bg-indigo-50 text-indigo-700",
    title: "IT & English Institute",
    desc: "Youth empowerment through Graphic Design, CPISM, computing, and English language training programs.",
  },
  {
    icon: "fa-hand-holding-dollar",
    color: "bg-emerald-50 text-emerald-700",
    title: "Emergency Financial Support",
    desc: "Rapid relief grants for families experiencing sudden economic hardship, medical crises, or urgent household emergencies.",
  },
  {
    icon: "fa-hands-praying",
    color: "bg-slate-100 text-slate-700",
    title: "Burial (Kafan & Dafan) Care",
    desc: "Dignified, free logistical and humanitarian funeral assistance supporting families during bereavement.",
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
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1600&q=80"
              alt="Kokan Help Foundation welfare work"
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
                className="rounded-full bg-amber-500 text-brand-dark font-bold px-4 py-2 text-sm"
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
                className="rounded-full border border-white/30 px-4 py-2 text-sm hover:bg-white/10"
                href="/communities/sahara"
              >
                Kokan Sahara
              </Link>
            </div>
            <p className="text-amber-300 uppercase text-xs font-bold tracking-widest">
              Founding Organization • Established 2018
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-3">
              Kokan Help Foundation
            </h1>
            <p className="text-blue-100 text-lg max-w-3xl leading-8 mt-5">
              A non-profit humanitarian organization based in North Karachi that
              created Kokan Community Pakistan to unite members across all
              communities under one Discount Card and welfare support system.
            </p>
            <p className="text-sm text-blue-200 mt-5">
              Al Raheem Arcade, Sector 10, North Karachi • 0330-2262264 /
              0333-3559144
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 py-16 space-y-16">
          <div className="grid md:grid-cols-3 gap-7">
            <div className="rounded-3xl bg-blue-50/70 border border-blue-100 p-7">
              <div className="w-12 h-12 rounded-2xl bg-brand-blue text-white grid place-items-center text-xl mb-4">
                <i className="fa-solid fa-eye" />
              </div>
              <h2 className="text-xl font-extrabold text-brand-dark">
                Our Vision
              </h2>
              <p className="text-sm text-slate-600 mt-2.5 leading-7">
                A caring, self-reliant community where every deserving family
                has dignified access to food security, timely healthcare,
                education concessions, and emergency support—regardless of which
                local circle they belong to.
              </p>
            </div>
            <div className="rounded-3xl bg-emerald-50/70 border border-emerald-100 p-7">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white grid place-items-center text-xl mb-4">
                <i className="fa-solid fa-bullseye" />
              </div>
              <h2 className="text-xl font-extrabold text-brand-dark">
                Our Mission
              </h2>
              <p className="text-sm text-slate-600 mt-2.5 leading-7">
                Deliver essential humanitarian aid—nourishment, medical
                transport, urgent supplies, and youth education—while providing
                one unified Discount Card accepted at partner schools,
                universities, and hospitals.
              </p>
            </div>
            <div className="rounded-3xl bg-amber-50/70 border border-amber-100 p-7">
              <div className="w-12 h-12 rounded-2xl bg-amber-600 text-white grid place-items-center text-xl mb-4">
                <i className="fa-solid fa-compass" />
              </div>
              <h2 className="text-xl font-extrabold text-brand-dark">
                Our Core Goals
              </h2>
              <p className="text-sm text-slate-600 mt-2.5 leading-7">
                Bridge critical gaps in healthcare and basic needs, respond
                swiftly to sudden family crises, empower youth with IT and
                English skills, and include every Kokani community under one
                door.
              </p>
            </div>
          </div>

          <div>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-royal">
                KCP Core Programs
              </p>
              <h2 className="text-3xl font-extrabold text-brand-dark mt-2">
                What Kokan Help Foundation Does Every Day
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {KHF_SERVICES.map((service) => (
                <div
                  key={service.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover:shadow-card-hover transition"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl ${service.color} grid place-items-center text-xl mb-4`}
                  >
                    <i className={`fa-solid ${service.icon}`} />
                  </div>
                  <h3 className="font-bold text-lg text-brand-dark">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-6">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-brand-dark text-white p-8 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Apply Through KCP&apos;s New Community
              </p>
              <h3 className="text-2xl md:text-3xl font-extrabold mt-2">
                Get Your Privilege Discount Card Today
              </h3>
              <p className="text-sm text-slate-300 mt-2 leading-7">
                Submit the online application form to register for school,
                university, and hospital concessions—open to members of all
                Kokani communities.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/privilege-card"
                className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-brand-dark font-extrabold text-sm transition"
              >
                Apply for Discount Card
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm transition"
              >
                Contact KCP Office
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
