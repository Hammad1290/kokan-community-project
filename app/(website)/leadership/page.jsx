import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";
import Reveal from "@/components/website/Reveal";

export const metadata = {
  title: "Leadership | Kokan Community Pakistan",
  description:
    "Leadership and welfare desks at Kokan Community Pakistan, created by Kokan Help Foundation.",
};

const TEAMS = [
  {
    name: "Executive & Card Verification Desk",
    description:
      "Oversees Privilege Discount Card reviews, approvals, and partner coordination.",
  },
  {
    name: "Education & Universities Desk",
    description:
      "Manages school and university fee concessions plus IT & English Language training.",
  },
  {
    name: "Healthcare & Ambulance Desk",
    description:
      "Coordinates partner hospital discounts, medical supplies, and ambulance transport.",
  },
  {
    name: "Ration & Family Relief Desk",
    description:
      "Handles confidential family verification, monthly ration drives, and burial care.",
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
              Kokan Help Foundation Departments
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-3">
              Leadership &amp; Welfare Desks
            </h1>
            <p className="text-blue-100 mt-5 max-w-3xl leading-8">
              Explore the dedicated teams managing Kokan Community Pakistan on
              behalf of Kokan Help Foundation to serve families across every
              community.
            </p>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAMS.map((team) => (
              <Reveal
                key={team.name}
                as="article"
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-card hover:shadow-card-hover transition"
              >
                <div className="w-20 h-20 rounded-full bg-blue-100 text-brand-blue grid place-items-center text-2xl mx-auto">
                  <i className="fa-solid fa-user-tie" />
                </div>
                <h2 className="text-lg font-bold text-brand-dark text-center mt-5">
                  {team.name}
                </h2>
                <p className="text-sm text-slate-500 text-center mt-2">
                  {team.description}
                </p>
                <p className="text-xs text-brand-blue font-semibold text-center mt-4">
                  Kokan Help Foundation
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
