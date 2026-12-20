import Link from "next/link";
import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";

export const metadata = {
  title: "About Us | Kokan Community Pakistan",
  description:
    "Learn how Kokan Help Foundation created Kokan Community Pakistan to serve families across all communities with Discount Cards, ration drives, healthcare, and education.",
};

export default function Page() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <section className={"page-view py-16 bg-white"} id={"view-about"}>
          <div className={"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16"}>
            <div className={"max-w-3xl"}>
              <span
                className={
                  "px-3.5 py-1.5 rounded-full bg-blue-50 text-brand-blue text-xs font-bold uppercase tracking-wider"
                }
              >
                About Kokan Help Foundation &amp; Vision
              </span>
              <h1
                className={
                  "font-heading text-4xl sm:text-5xl font-extrabold text-brand-dark mt-3"
                }
              >
                Created by Kokan Help Foundation for Every Deserving Family
              </h1>
              <p className={"text-slate-600 text-lg mt-4 leading-relaxed"}>
                Established in 2018 in Karachi,{" "}
                <strong>Kokan Help Foundation (KCP)</strong> launched{" "}
                <strong>Kokan Community Pakistan</strong> to bring together
                community members scattered across smaller circles—including{" "}
                <strong>Bahadurabad Kokan</strong>,{" "}
                <strong>Kokan Sahara</strong>, and others—under one caring,
                accessible welfare platform.
              </p>
            </div>

            <div className={"grid md:grid-cols-3 gap-8"}>
              <div
                className={"p-8 rounded-3xl bg-blue-50/70 border border-blue-100"}
              >
                <div
                  className={
                    "w-12 h-12 rounded-2xl bg-brand-blue text-white flex items-center justify-center text-xl mb-5"
                  }
                >
                  <i className={"fa-solid fa-eye"}></i>
                </div>
                <h3
                  className={"font-heading text-xl font-extrabold text-brand-dark"}
                >
                  Our Vision
                </h3>
                <p className={"text-sm text-slate-600 mt-2 leading-relaxed"}>
                  To build a compassionate, self-reliant community where no
                  student leaves school or university due to tuition barriers,
                  no patient is turned away from medical care, and every
                  deserving family receives dignified food and ration support.
                </p>
              </div>
              <div
                className={
                  "p-8 rounded-3xl bg-emerald-50/70 border border-emerald-100"
                }
              >
                <div
                  className={
                    "w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-xl mb-5"
                  }
                >
                  <i className={"fa-solid fa-bullseye"}></i>
                </div>
                <h3
                  className={"font-heading text-xl font-extrabold text-brand-dark"}
                >
                  Our Mission
                </h3>
                <p className={"text-sm text-slate-600 mt-2 leading-relaxed"}>
                  Deliver practical humanitarian relief—monthly rations,
                  ambulance transport, emergency medical supplies, IT &amp;
                  language skills, and burial services—alongside a unified
                  Privilege Discount Card open to members of every community.
                </p>
              </div>
              <div
                className={
                  "p-8 rounded-3xl bg-amber-50/70 border border-amber-100"
                }
              >
                <div
                  className={
                    "w-12 h-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center text-xl mb-5"
                  }
                >
                  <i className={"fa-solid fa-scale-balanced"}></i>
                </div>
                <h3
                  className={"font-heading text-xl font-extrabold text-brand-dark"}
                >
                  Accountability &amp; Dignity
                </h3>
                <p className={"text-sm text-slate-600 mt-2 leading-relaxed"}>
                  Every Privilege Card application and family relief case is
                  verified respectfully and confidentially by KCP admins so
                  aid and partner discounts reach genuinely deserving people.
                </p>
              </div>
            </div>

            <div className={"bg-brand-dark text-white rounded-3xl p-8 sm:p-12"}>
              <h2 className={"font-heading text-2xl sm:text-3xl font-extrabold mb-3"}>
                One Platform Welcoming Members From All Communities
              </h2>
              <p className={"text-slate-300 text-sm sm:text-base max-w-3xl mb-8"}>
                Kokan Help Foundation leads and manages the welfare programs and
                Privilege Discount Card, while warmly welcoming families from
                every Kokani community circle.
              </p>
              <div className={"grid md:grid-cols-3 gap-8"}>
                <div className={"border-l-4 border-amber-500 pl-5 space-y-2"}>
                  <h4 className={"font-heading font-bold text-lg text-amber-300"}>
                    1. Kokan Help Foundation (Founder)
                  </h4>
                  <p className={"text-sm text-slate-300"}>
                    Drives the Privilege Discount Card, monthly ration &amp;
                    food packs, 24/7 ambulance, emergency financial aid, burial
                    care, and IT &amp; English training.
                  </p>
                  <Link
                    href={"/communities/foundation"}
                    className={
                      "inline-block text-xs font-bold text-white underline pt-1"
                    }
                  >
                    Explore KCP Profile →
                  </Link>
                </div>
                <div className={"border-l-4 border-brand-royal pl-5 space-y-2"}>
                  <h4 className={"font-heading font-bold text-lg text-blue-300"}>
                    2. Bahadurabad Kokan (Included)
                  </h4>
                  <p className={"text-sm text-slate-300"}>
                    Members and families from Bahadurabad Kokan are included in
                    this new community to apply directly for Discount Cards and
                    welfare assistance.
                  </p>
                  <Link
                    href={"/communities/bahadurabad"}
                    className={
                      "inline-block text-xs font-bold text-white underline pt-1"
                    }
                  >
                    View Community Profile →
                  </Link>
                </div>
                <div className={"border-l-4 border-emerald-500 pl-5 space-y-2"}>
                  <h4
                    className={"font-heading font-bold text-lg text-emerald-300"}
                  >
                    3. Kokan Sahara (Included)
                  </h4>
                  <p className={"text-sm text-slate-300"}>
                    Families belonging to Kokan Sahara can register once on our
                    platform to benefit from school, university, hospital, and
                    ration programs.
                  </p>
                  <Link
                    href={"/communities/sahara"}
                    className={
                      "inline-block text-xs font-bold text-white underline pt-1"
                    }
                  >
                    View Community Profile →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <section className={"py-20 bg-white"}>
            <div className={"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"}>
              <div className={"grid lg:grid-cols-12 gap-10 items-center"}>
                <div className={"lg:col-span-6 space-y-5"}>
                  <span
                    className={
                      "px-3.5 py-1.5 rounded-full bg-blue-50 text-brand-blue text-xs font-bold uppercase tracking-wider"
                    }
                  >
                    Why We Built This
                  </span>
                  <h2
                    className={
                      "font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark leading-tight"
                    }
                  >
                    Simplifying Access to Discounts &amp; Essential Family Aid
                  </h2>
                  <p
                    className={"text-slate-600 text-sm sm:text-base leading-relaxed"}
                  >
                    Instead of families navigating separate offices across
                    scattered neighborhood groups, Kokan Help Foundation created
                    one central portal where any community member can submit
                    the Privilege Card form and connect with verified benefits.
                  </p>
                  <p
                    className={"text-slate-600 text-sm sm:text-base leading-relaxed"}
                  >
                    Whether helping a student secure school or university fee
                    concessions, arranging hospital and diagnostic discounts, or
                    delivering monthly ration packs to a needy household, every
                    effort is guided by compassion and transparency.
                  </p>
                  <div className={"pt-2 flex flex-wrap gap-3"}>
                    <Link
                      href={"/privilege-card"}
                      className={
                        "px-6 py-3 rounded-xl bg-brand-dark hover:bg-brand-blue text-white font-bold text-sm transition"
                      }
                    >
                      Apply for Discount Card
                    </Link>
                    <Link
                      href={"/welfare"}
                      className={
                        "px-6 py-3 rounded-xl border border-slate-300 hover:border-brand-blue text-brand-dark font-bold text-sm transition"
                      }
                    >
                      Explore Welfare Programs
                    </Link>
                  </div>
                </div>

                <div className={"lg:col-span-6 grid sm:grid-cols-2 gap-5"}>
                  <div
                    className={
                      "p-6 rounded-3xl bg-slate-50 border border-slate-100 shadow-card"
                    }
                  >
                    <div
                      className={
                        "w-11 h-11 rounded-2xl bg-blue-100 text-brand-blue flex items-center justify-center text-lg mb-4"
                      }
                    >
                      <i className={"fa-solid fa-graduation-cap"}></i>
                    </div>
                    <h3
                      className={
                        "font-heading font-extrabold text-base text-brand-dark"
                      }
                    >
                      Schools, Universities &amp; IT Skills
                    </h3>
                    <p className={"text-xs text-slate-600 mt-2 leading-relaxed"}>
                      Helping students stay enrolled through fee concessions and
                      training youth at KCP&apos;s IT &amp; English Language
                      Institute.
                    </p>
                  </div>

                  <div
                    className={
                      "p-6 rounded-3xl bg-slate-50 border border-slate-100 shadow-card"
                    }
                  >
                    <div
                      className={
                        "w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-lg mb-4"
                      }
                    >
                      <i className={"fa-solid fa-heart-pulse"}></i>
                    </div>
                    <h3
                      className={
                        "font-heading font-extrabold text-base text-brand-dark"
                      }
                    >
                      Hospitals &amp; Ambulance Care
                    </h3>
                    <p className={"text-xs text-slate-600 mt-2 leading-relaxed"}>
                      Connecting families with partner hospitals, diagnostic
                      discounts, ambulance transport, and urgent medical
                      supplies.
                    </p>
                  </div>

                  <div
                    className={
                      "p-6 rounded-3xl bg-slate-50 border border-slate-100 shadow-card"
                    }
                  >
                    <div
                      className={
                        "w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center text-lg mb-4"
                      }
                    >
                      <i className={"fa-solid fa-wheat-awn"}></i>
                    </div>
                    <h3
                      className={
                        "font-heading font-extrabold text-base text-brand-dark"
                      }
                    >
                      Ration &amp; Essential Items
                    </h3>
                    <p className={"text-xs text-slate-600 mt-2 leading-relaxed"}>
                      Supporting needy families, widows, and low-income homes
                      with monthly kitchen rations and vital necessities.
                    </p>
                  </div>

                  <div
                    className={
                      "p-6 rounded-3xl bg-slate-50 border border-slate-100 shadow-card"
                    }
                  >
                    <div
                      className={
                        "w-11 h-11 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-lg mb-4"
                      }
                    >
                      <i className={"fa-solid fa-user-shield"}></i>
                    </div>
                    <h3
                      className={
                        "font-heading font-extrabold text-base text-brand-dark"
                      }
                    >
                      Emergency &amp; Burial Relief
                    </h3>
                    <p className={"text-xs text-slate-600 mt-2 leading-relaxed"}>
                      Providing urgent financial assistance during sudden crises
                      and dignified Kafan &amp; Dafan burial support.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </section>
      </main>
      <Footer />
    </>
  );
}
