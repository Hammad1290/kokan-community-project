import Link from "next/link";
import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";

export const metadata = {
  title: "Welfare Services | Kokan Community Pakistan",
  description:
    "Explore welfare programs and Privilege Discount Card benefits created by Kokan Help Foundation — covering schools, universities, hospitals, monthly ration, ambulance, and emergency relief.",
};

export default function Page() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <section className={"page-view py-16 bg-slate-50"} id={"view-services"}>
          <div className={"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12"}>
            <div className={"text-center max-w-3xl mx-auto"}>
              <span
                className={
                  "px-3.5 py-1.5 rounded-full bg-blue-100 text-brand-blue text-xs font-bold uppercase tracking-wider"
                }
              >
                Kokan Help Foundation Welfare Ecosystem
              </span>
              <h1
                className={
                  "font-heading text-4xl font-extrabold text-brand-dark mt-3"
                }
              >
                Discount Card &amp; Essential Welfare Services
              </h1>
              <p className={"text-slate-600 mt-3"}>
                Every program below is delivered by Kokan Help Foundation and
                open to members from Bahadurabad Kokan, Kokan Sahara, and all
                other communities.
              </p>
            </div>
            <div className={"grid md:grid-cols-2 gap-8"}>
              <div
                className={
                  "bg-white p-8 rounded-3xl shadow-card border border-slate-100 space-y-4"
                }
              >
                <div className={"flex items-center justify-between"}>
                  <span
                    className={
                      "px-3 py-1 rounded-full bg-blue-100 text-brand-blue text-xs font-bold"
                    }
                  >
                    Education &amp; Skills Wing
                  </span>
                  <span className={"text-xs font-bold text-slate-400"}>
                    Kokan Help Foundation
                  </span>
                </div>
                <h3
                  className={
                    "font-heading text-2xl font-extrabold text-brand-dark"
                  }
                >
                  School, College &amp; University Fee Concessions
                </h3>
                <p className={"text-sm text-slate-600 leading-relaxed"}>
                  Discount Card holders receive verified tuition fee concessions
                  at partner schools, colleges, and universities—paired with
                  KCP&apos;s IT and English Language Institute offering Graphic
                  Design, CPISM, and career-ready courses.
                </p>
                <ul className={"text-xs text-slate-700 space-y-2 pt-2"}>
                  <li>
                    <i className={"fa-solid fa-check text-brand-blue mr-2"}></i>
                    Partner School &amp; University Fee Discounts via Privilege
                    Card
                  </li>
                  <li>
                    <i className={"fa-solid fa-check text-brand-blue mr-2"}></i>
                    IT, Graphic Design &amp; English Language Training Programs
                  </li>
                </ul>
                <Link
                  href={"/privilege-card"}
                  className={
                    "inline-block mt-3 px-5 py-2.5 rounded-xl bg-brand-blue text-white text-xs font-bold"
                  }
                >
                  Apply for Discount Card
                </Link>
              </div>

              <div
                className={
                  "bg-white p-8 rounded-3xl shadow-card border border-slate-100 space-y-4"
                }
              >
                <div className={"flex items-center justify-between"}>
                  <span
                    className={
                      "px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold"
                    }
                  >
                    Healthcare Wing
                  </span>
                  <span className={"text-xs font-bold text-slate-400"}>
                    Kokan Help Foundation
                  </span>
                </div>
                <h3
                  className={
                    "font-heading text-2xl font-extrabold text-brand-dark"
                  }
                >
                  Hospital Discounts, Ambulance &amp; Medical Aid
                </h3>
                <p className={"text-sm text-slate-600 leading-relaxed"}>
                  Privilege Card holders receive verified bill concessions at
                  partner hospitals and diagnostic laboratories, while KCP&apos;s
                  healthcare desk arranges emergency ambulance transport and
                  urgent medical supplies.
                </p>
                <ul className={"text-xs text-slate-700 space-y-2 pt-2"}>
                  <li>
                    <i
                      className={"fa-solid fa-check text-emerald-600 mr-2"}
                    ></i>
                    Partner Hospital OPD, Diagnostic &amp; Surgery Concessions
                  </li>
                  <li>
                    <i
                      className={"fa-solid fa-check text-emerald-600 mr-2"}
                    ></i>
                    24/7 Ambulance Shifting &amp; Emergency Medical Supplies
                  </li>
                </ul>
                <Link
                  href={"/privilege-card"}
                  className={
                    "inline-block mt-3 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                  }
                >
                  Get Medical Discount Card
                </Link>
              </div>

              <div
                className={
                  "bg-white p-8 rounded-3xl shadow-card border border-slate-100 space-y-4"
                }
              >
                <div className={"flex items-center justify-between"}>
                  <span
                    className={
                      "px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold"
                    }
                  >
                    Food &amp; Ration Wing
                  </span>
                  <span className={"text-xs font-bold text-slate-400"}>
                    Kokan Help Foundation
                  </span>
                </div>
                <h3
                  className={
                    "font-heading text-2xl font-extrabold text-brand-dark"
                  }
                >
                  Monthly Ration, Food &amp; Essential Items
                </h3>
                <p className={"text-sm text-slate-600 leading-relaxed"}>
                  Deserving and poor families across our communities receive
                  complete monthly grocery ration packages and essential
                  household items—delivered discreetly to protect family
                  dignity.
                </p>
                <ul className={"text-xs text-slate-700 space-y-2 pt-2"}>
                  <li>
                    <i className={"fa-solid fa-check text-amber-600 mr-2"}></i>
                    Monthly Staple Ration Packs for Low-Income Homes &amp;
                    Widows
                  </li>
                  <li>
                    <i className={"fa-solid fa-check text-amber-600 mr-2"}></i>
                    Ramadan Food Hampers &amp; Seasonal Essential Relief Drives
                  </li>
                </ul>
                <Link
                  href={"/contact"}
                  className={
                    "inline-block mt-3 px-5 py-2.5 rounded-xl bg-amber-600 text-white text-xs font-bold"
                  }
                >
                  Request or Sponsor Ration Aid
                </Link>
              </div>

              <div
                className={
                  "bg-white p-8 rounded-3xl shadow-card border border-slate-100 space-y-4"
                }
              >
                <div className={"flex items-center justify-between"}>
                  <span
                    className={
                      "px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold"
                    }
                  >
                    Crisis &amp; Family Care
                  </span>
                  <span className={"text-xs font-bold text-slate-400"}>
                    Kokan Help Foundation
                  </span>
                </div>
                <h3
                  className={
                    "font-heading text-2xl font-extrabold text-brand-dark"
                  }
                >
                  Emergency Financial Relief &amp; Burial Services
                </h3>
                <p className={"text-sm text-slate-600 leading-relaxed"}>
                  Direct emergency financial support for families facing sudden
                  hardships, elder care assistance, and respectful, free Kafan
                  &amp; Dafan burial services during times of bereavement.
                </p>
                <ul className={"text-xs text-slate-700 space-y-2 pt-2"}>
                  <li>
                    <i className={"fa-solid fa-check text-indigo-600 mr-2"}></i>
                    Urgent Hardship Grants &amp; Senior Citizen Assistance
                  </li>
                  <li>
                    <i className={"fa-solid fa-check text-indigo-600 mr-2"}></i>
                    Dignified Free Burial (Kafan &amp; Dafan) Coordination
                  </li>
                </ul>
                <Link
                  href={"/contact"}
                  className={
                    "inline-block mt-3 px-5 py-2.5 rounded-xl bg-brand-dark text-white text-xs font-bold"
                  }
                >
                  Inquire About Support
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
