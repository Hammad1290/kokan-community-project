import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";
import Reveal from "@/components/website/Reveal";

export const metadata = {
  title: "Leadership | Kokan Community Pakistan",
  description:
    "Leadership and coordination desks at Kokan Community Pakistan (KCP), initiated by Kokan Help Foundation (KHF).",
};

// Dynamic desks list — edit titles or descriptions here.
const LEADERSHIP_DESKS = [
  {
    id: "card-desk",
    icon: "fa-id-card-clip",
    name: "Executive & Card Verification Desk",
    description:
      "Oversees Family Support Discount Card applications, verification, and issuance.",
    org: "Kokan Community Pakistan",
  },
  {
    id: "university-desk",
    icon: "fa-graduation-cap",
    name: "University Partnerships Desk",
    description:
      "Coordinates our signed agreement with Al-Kawthar University for cardholder families.",
    org: "Kokan Community Pakistan",
  },
  {
    id: "expansion-desk",
    icon: "fa-handshake-angle",
    name: "Upcoming Partners Desk",
    description:
      "Works on future agreements with schools, diagnostic laboratories, and medical stores.",
    org: "Kokan Community Pakistan",
  },
  {
    id: "community-desk",
    icon: "fa-users",
    name: "Community Outreach Desk",
    description:
      "Welcomes participating communities like Kokan Community Landhi and invites new communities to join.",
    org: "Kokan Help Foundation (KHF)",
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
            <p className="text-blue-200 uppercase tracking-widest text-sm">
              Kokan Community Pakistan Desks
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-3">
              Leadership &amp; Coordination Desks
            </h1>
            <p className="text-blue-100 mt-5 max-w-3xl leading-8">
              Explore the teams coordinating Kokan Community Pakistan (KCP),
              initiated by Kokan Help Foundation (KHF) to serve families with
              the Family Support Discount Card.
            </p>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEADERSHIP_DESKS.map((team) => (
              <Reveal
                key={team.id}
                as="article"
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-card hover:shadow-card-hover transition"
              >
                <div className="w-20 h-20 rounded-full bg-blue-100 text-brand-blue grid place-items-center text-2xl mx-auto">
                  <i className={`fa-solid ${team.icon}`} />
                </div>
                <h2 className="text-lg font-bold text-brand-dark text-center mt-5">
                  {team.name}
                </h2>
                <p className="text-sm text-slate-500 text-center mt-2">
                  {team.description}
                </p>
                <p className="text-xs text-brand-blue font-semibold text-center mt-4">
                  {team.org}
                </p>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
