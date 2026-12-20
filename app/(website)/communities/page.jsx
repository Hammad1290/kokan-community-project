import Link from "next/link";
import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";
import Reveal from "@/components/website/Reveal";

export const metadata = {
  title: "Communities Network | Kokan Community Pakistan",
  description:
    "Created by Kokan Help Foundation — welcoming members from Bahadurabad Kokan, Kokan Sahara, and other local communities onto one welfare platform.",
};

const PILLARS = [
  {
    icon: "fa-hands-holding-circle",
    label: "Founder & Lead Organization",
    title: "Kokan Help Foundation",
    subtitle: "Discount Card, Ration Drives, Ambulance & Education",
    description:
      "Established in 2018, KCP created Kokan Community Pakistan to deliver Privilege Discount Cards, monthly ration kits, medical aid, and youth training.",
    href: "/communities/foundation",
  },
  {
    icon: "fa-users",
    label: "Included Community",
    title: "Bahadurabad Kokan",
    subtitle: "Central Karachi Neighborhood Circle",
    description:
      "Families from the Bahadurabad Kokan community are welcomed into our new platform to apply for Discount Cards and connect neighbors with KCP aid.",
    href: "/communities/bahadurabad",
  },
  {
    icon: "fa-hand-holding-heart",
    label: "Included Community",
    title: "Kokan Sahara",
    subtitle: "Community Care & Family Solidarity",
    description:
      "Members belonging to Kokan Sahara can register directly under KCP's community platform for school, university, hospital, and ration support.",
    href: "/communities/sahara",
  },
];

export default function Page() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <section className="bg-brand-navy text-white py-20">
          <div className="max-w-7xl mx-auto px-4">
            <p className="text-blue-200 uppercase tracking-widest text-sm">
              Created by Kokan Help Foundation
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-3">
              One New Community. Welcoming Members From All Circles.
            </h1>
            <p className="text-blue-100 mt-5 max-w-3xl leading-8">
              Kokan Help Foundation launched Kokan Community Pakistan so
              individuals belonging to Bahadurabad Kokan, Kokan Sahara, or any
              other Kokani community can access one Discount Card and welfare
              support system.
            </p>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-3 gap-7">
            {PILLARS.map((pillar) => (
              <Reveal
                key={pillar.href}
                as="article"
                className="rounded-3xl bg-white border border-slate-100 shadow-card hover:shadow-card-hover transition p-8"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-brand-blue grid place-items-center text-2xl">
                  <i className={`fa-solid ${pillar.icon}`} />
                </div>
                <p className="text-xs uppercase tracking-wider font-bold text-brand-blue mt-6">
                  {pillar.label}
                </p>
                <h2 className="text-2xl font-extrabold text-brand-dark mt-2">
                  {pillar.title}
                </h2>
                <p className="text-sm text-amber-700 font-bold mt-2">
                  {pillar.subtitle}
                </p>
                <p className="text-sm text-slate-600 leading-7 mt-4">
                  {pillar.description}
                </p>
                <Link
                  href={pillar.href}
                  className="inline-block mt-6 text-sm font-bold text-brand-blue hover:text-brand-navy"
                >
                  Explore community →
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
