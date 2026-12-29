import Link from "next/link";
import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";
import Reveal from "@/components/website/Reveal";

export const metadata = {
  title: "Communities | Kokan Community Pakistan",
  description:
    "Kokan Community Pakistan (KCP) was initiated by Kokan Help Foundation (KHF). Kokan Community Landhi is a participating community, and other communities across Pakistan are welcome to join.",
};

// Dynamic key-value list of communities — add a new entry here when another community joins KCP.
const COMMUNITIES_LIST = [
  {
    id: "khf",
    icon: "fa-hands-holding-circle",
    label: "Founding Organization",
    title: "Kokan Help Foundation (KHF)",
    subtitle: "Project Initiator • Started KCP",
    description:
      "The community that initiated Kokan Community Pakistan to invite area-wise Kokani communities across Pakistan onto one shared platform starting with the Family Support Discount Card.",
    href: "/communities/khf",
    ctaLabel: "Explore profile →",
    badgeClass: "text-brand-blue",
    iconBgClass: "bg-blue-50 text-brand-blue",
  },
  {
    id: "landhi",
    icon: "fa-hand-holding-heart",
    label: "Joined Community",
    title: "Kokan Community Landhi",
    subtitle: "Participating Community on KCP",
    description:
      "We warmly welcome and sincerely thank Kokan Community Landhi for joining Kokan Community Pakistan and standing with us to serve community families.",
    href: "/communities/landhi",
    ctaLabel: "View welcome profile →",
    badgeClass: "text-emerald-700",
    iconBgClass: "bg-emerald-50 text-emerald-700",
  },
  {
    id: "join",
    icon: "fa-handshake-angle",
    label: "Open Invitation",
    title: "Join With Your Community",
    subtitle: "Welcoming Area-Wise Communities",
    description:
      "We invite other Kokani communities across Pakistan to join the KCP platform. Whenever a community joins, we create its dedicated profile and recognize its contribution.",
    href: "/contact",
    ctaLabel: "Connect with KCP →",
    badgeClass: "text-amber-700",
    iconBgClass: "bg-amber-50 text-amber-700",
  },
];

export default function Page() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <section className="bg-brand-navy text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-blue-200 uppercase tracking-widest text-sm font-semibold">
              Started by Kokan Help Foundation (KHF)
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-3">
              Communities Participating in KCP
            </h1>
            <p className="text-blue-100 mt-5 max-w-3xl leading-8">
              Kokan Community Pakistan is a growing initiative welcoming
              area-wise communities across Pakistan to work together and serve
              families. Right now, Kokan Community Landhi has joined us
              alongside our founding community, Kokan Help Foundation — and our
              doors are open to many more.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-3 gap-7">
            {COMMUNITIES_LIST.map((community) => (
              <Reveal
                key={community.id}
                as="article"
                className="rounded-3xl bg-white border border-slate-100 shadow-card hover:shadow-card-hover transition p-8 flex flex-col"
              >
                <div
                  className={`w-14 h-14 rounded-2xl ${community.iconBgClass} grid place-items-center text-2xl`}
                >
                  <i className={`fa-solid ${community.icon}`} />
                </div>
                <p
                  className={`text-xs uppercase tracking-wider font-bold mt-6 ${community.badgeClass}`}
                >
                  {community.label}
                </p>
                <h2 className="text-2xl font-extrabold text-brand-dark mt-2">
                  {community.title}
                </h2>
                <p className="text-sm text-amber-700 font-bold mt-2">
                  {community.subtitle}
                </p>
                <p className="text-sm text-slate-600 leading-7 mt-4 flex-1">
                  {community.description}
                </p>
                <Link
                  href={community.href}
                  className="inline-block mt-6 text-sm font-bold text-brand-blue hover:text-brand-navy"
                >
                  {community.ctaLabel}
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
