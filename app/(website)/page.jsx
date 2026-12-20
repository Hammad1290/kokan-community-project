import Link from "next/link";
import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Marquee from "@/components/website/layout/Marquee";
import Footer from "@/components/website/layout/Footer";
import FallbackImage from "@/components/website/FallbackImage";
import FoundingCommunitiesSlider from "@/components/website/FoundingCommunitiesSlider";
import ProjectsShowcase from "@/components/website/ProjectsShowcase";
import FaqSection from "@/components/website/FaqSection";

export const metadata = {
  title: "Kokan Community Pakistan | Created by Kokan Help Foundation",
  description:
    "Created by Kokan Help Foundation — an inclusive community platform offering Privilege Discount Cards for schools, universities, and hospitals alongside ration and welfare support.",
};

export default function Page() {
  return (
    <>
      <TopBar />
      <Header />

      <section className={"relative bg-slate-950 text-white overflow-hidden"}>
        <div className={"absolute inset-0"}>
          <FallbackImage
            alt={"Kokan Community Pakistan Welfare"}
            className={"w-full h-full object-cover opacity-35"}
            fallbackSrc={
              "https://placehold.co/1920x900/071E4A/FFFFFF?text=Kokan+Community+Pakistan"
            }
            src={
              "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1920&q=80"
            }
          />
          <div
            className={
              "absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-navy/90 to-brand-blue/65"
            }
          ></div>
        </div>

        <div
          className={
            "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:pt-10 lg:pb-20"
          }
        >
          <div className={"grid lg:grid-cols-12 gap-12 items-center"}>
            <div className={"lg:col-span-7 space-y-6"}>
              <div
                className={
                  "inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-xs sm:text-sm font-semibold text-blue-200"
                }
              >
                <span
                  className={
                    "w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"
                  }
                ></span>
                <span>
                  Created by Kokan Help Foundation • Open to All Communities
                </span>
              </div>

              <h1
                className={
                  "font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]"
                }
              >
                Together We Care.
                <br />
                <span
                  className={
                    "text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-amber-300"
                  }
                >
                  One Platform. A Stronger Future.
                </span>
              </h1>

              <p
                className={
                  "text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed"
                }
              >
                <strong>Kokan Help Foundation (KCP)</strong> has created{" "}
                <strong>Kokan Community Pakistan</strong> — a welcoming new
                community platform that includes members from{" "}
                <em>Bahadurabad Kokan</em>, <em>Kokan Sahara</em>, and other
                local communities. Any deserving person or family can apply once
                for our <strong>Privilege Discount Card</strong> for schools,
                universities, and hospitals, and access monthly ration, food,
                healthcare, and essential welfare support.
              </p>

              <div className={"flex flex-wrap items-center gap-4 pt-2"}>
                <Link
                  href={"/privilege-card"}
                  className={
                    "px-7 py-4 rounded-xl bg-brand-royal hover:bg-blue-600 text-white font-bold text-sm sm:text-base shadow-xl shadow-blue-900/40 transition flex items-center gap-2.5"
                  }
                >
                  <i className={"fa-solid fa-id-card-clip text-lg"}></i>
                  <span>Apply For Discount Card</span>
                </Link>

                <Link
                  href={"/welfare"}
                  className={
                    "px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm sm:text-base backdrop-blur-sm transition flex items-center gap-2"
                  }
                >
                  <span>Explore KCP Welfare Services</span>
                  <i className={"fa-solid fa-arrow-right"}></i>
                </Link>
              </div>

              <div
                className={
                  "pt-6 border-t border-white/15 grid grid-cols-3 gap-4 max-w-lg"
                }
              >
                <div>
                  <div
                    className={"text-2xl sm:text-3xl font-extrabold text-white"}
                  >
                    2018
                  </div>
                  <div className={"text-xs text-blue-200"}>KCP Established</div>
                </div>
                <div>
                  <div
                    className={
                      "text-2xl sm:text-3xl font-extrabold text-amber-400"
                    }
                  >
                    1 Card
                  </div>
                  <div className={"text-xs text-blue-200"}>
                    Schools, Universities &amp; Hospitals
                  </div>
                </div>
                <div>
                  <div
                    className={
                      "text-2xl sm:text-3xl font-extrabold text-emerald-400"
                    }
                  >
                    All Care
                  </div>
                  <div className={"text-xs text-blue-200"}>
                    Ration, Food &amp; Relief
                  </div>
                </div>
              </div>
            </div>

            <div className={"lg:col-span-5"}>
              <div
                className={
                  "bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
                }
              >
                <div className={"flex items-center justify-between"}>
                  <span
                    className={
                      "text-xs font-bold uppercase tracking-wider text-amber-300"
                    }
                  >
                    Official KCP Privilege Pass
                  </span>
                  <span
                    className={
                      "px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30"
                    }
                  >
                    Active 2026
                  </span>
                </div>

                {/* card */}

                {/* <div
                  className={
                    "privilege-card-bg rounded-2xl p-5 border border-blue-400/30 shadow-xl"
                  }
                >
                  <div className={"flex justify-between items-start mb-6"}>
                    <div>
                      <div
                        className={
                          "text-[10px] uppercase tracking-widest text-blue-300"
                        }
                      >
                        Created by Kokan Help Foundation
                      </div>
                      <div
                        className={"font-heading font-bold text-lg text-white"}
                      >
                        COMMUNITY DISCOUNT &amp; WELFARE CARD
                      </div>
                    </div>
                    <i
                      className={"fa-solid fa-wifi rotate-90 text-blue-300/70"}
                    ></i>
                  </div>

                  <div className={"flex items-end justify-between"}>
                    <div>
                      <div className={"text-[10px] text-slate-300"}>
                        Open to Members Across All Communities
                      </div>
                      <div
                        className={
                          "font-mono text-sm tracking-wider text-amber-300 font-bold"
                        }
                      >
                        Community Membership ID
                      </div>
                    </div>
                    <div
                      className={"bg-white p-1.5 rounded-lg text-brand-dark"}
                    >
                      <i className={"fa-solid fa-qrcode text-2xl"}></i>
                    </div>
                  </div>
                </div> */}

                {/* Actual Discount Card Images */}
                <div className="relative overflow-hidden rounded-2xl shadow-xl border border-white/20 w-full">
                  <style>{`
        @keyframes cardBackFade {
          0%, 45% { opacity: 0; }
          50%, 95% { opacity: 1; }
          100% { opacity: 0; }
        }
        .card-back-fade {
          animation: cardBackFade 6s ease-in-out infinite;
        }
      `}</style>

                  <img
                    src="/card_front.png"
                    alt="Kokan Community Pakistan Discount Card - Front"
                    className="w-full h-auto object-contain block"
                  />
                  <img
                    src="/card_back.png"
                    alt="Kokan Community Pakistan Discount Card - Back"
                    className="card-back-fade absolute inset-0 w-full h-full object-contain"
                  />
                </div>

                <div className={"space-y-3 text-sm text-slate-200"}>
                  <div className={"flex items-center gap-3"}>
                    <i
                      className={"fa-solid fa-circle-check text-emerald-400"}
                    ></i>
                    <span>
                      <strong>Schools &amp; Universities</strong> Tuition Fee
                      Discounts
                    </span>
                  </div>

                  <div className={"flex items-center gap-3"}>
                    <i
                      className={"fa-solid fa-circle-check text-emerald-400"}
                    ></i>
                    <span>
                      <strong>Partner Hospitals</strong> &amp; Diagnostic Lab
                      Concessions
                    </span>
                  </div>

                  <div className={"flex items-center gap-3"}>
                    <i
                      className={"fa-solid fa-circle-check text-emerald-400"}
                    ></i>
                    <span>
                      <strong>Monthly Ration, Food</strong> &amp; Essential
                      Family Relief
                    </span>
                  </div>
                </div>

                <Link
                  href={"/privilege-card"}
                  className={
                    "block text-center w-full py-3.5 rounded-xl bg-white text-brand-navy hover:bg-blue-50 font-extrabold text-sm transition shadow-md"
                  }
                >
                  Submit Discount Card Form →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FoundingCommunitiesSlider />

      <Marquee />

      <section
        className={
          "py-14 lg:py-16 bg-gradient-to-r from-brand-navy via-brand-blue to-brand-dark text-white relative overflow-hidden"
        }
      >
        <div className={"absolute inset-0 opacity-10 bg-grid-pattern"}></div>
        <div className={"relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"}>
          <div className={"grid lg:grid-cols-12 gap-8 items-center"}>
            {/* Large Owner Photo Card */}
            <div className={"lg:col-span-4"}>
              <div
                className={
                  "bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-3.5 shadow-xl"
                }
              >
                <div
                  className={
                    "relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden border border-amber-400/50 bg-brand-dark"
                  }
                >
                  <FallbackImage
                    alt={"Muhammad Haris Kokani"}
                    className={"w-full h-full object-cover object-top"}
                    fallbackSrc={
                      "https://placehold.co/600x600/071E4A/FFFFFF?text=Owner"
                    }
                    src={
                      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80"
                    }
                  />
                  <div
                    className={
                      "absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-dark via-brand-dark/80 to-transparent p-4"
                    }
                  >
                    <span
                      className={
                        "inline-block px-2.5 py-0.5 rounded-full bg-amber-400 text-brand-dark text-[10px] font-extrabold uppercase tracking-wider"
                      }
                    >
                      Founder &amp; Owner
                    </span>
                    <h3
                      className={
                        "font-heading text-xl font-extrabold text-white mt-1"
                      }
                    >
                      Muhammad Haris Kokani
                    </h3>
                    <p className={"text-xs text-blue-200"}>
                      Kokan Help Foundation • Karachi
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Concise Work & Organization Details */}
            <div className={"lg:col-span-8 space-y-4"}>
              <div
                className={"flex flex-wrap items-center justify-between gap-3"}
              >
                <div>
                  <span
                    className={
                      "text-xs font-bold uppercase tracking-wider text-amber-300"
                    }
                  >
                    Community Founder &amp; Vision
                  </span>
                  <h2
                    className={
                      "font-heading text-2xl sm:text-3xl font-extrabold text-white mt-0.5"
                    }
                  >
                    Leadership Behind Kokan Help Foundation &amp; Community Care
                  </h2>
                </div>
                <Link
                  href={"/about"}
                  className={
                    "px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-brand-dark font-extrabold text-xs sm:text-sm transition shrink-0"
                  }
                >
                  KCP Profile &amp; Vision →
                </Link>
              </div>

              <p className={"text-sm text-blue-100 leading-relaxed max-w-3xl"}>
                With hands-on dedication to social welfare since establishing
                Kokan Help Foundation in 2018, leadership created Kokan
                Community Pakistan so members belonging to Bahadurabad Kokan,
                Kokan Sahara, and other local communities can access one
                transparent Discount Card and ration relief network.
              </p>

              <div className={"grid sm:grid-cols-3 gap-3 pt-1 text-xs"}>
                <div
                  className={
                    "bg-white/10 border border-white/15 rounded-2xl px-4 py-3"
                  }
                >
                  <div className={"font-bold text-amber-300"}>Work Focus</div>
                  <div className={"text-white font-semibold mt-0.5"}>
                    Discount Cards &amp; Family Relief
                  </div>
                </div>
                <div
                  className={
                    "bg-white/10 border border-white/15 rounded-2xl px-4 py-3"
                  }
                >
                  <div className={"font-bold text-emerald-300"}>Created By</div>
                  <div className={"text-white font-semibold mt-0.5"}>
                    Kokan Help Foundation (Est. 2018)
                  </div>
                </div>
                <div
                  className={
                    "bg-white/10 border border-white/15 rounded-2xl px-4 py-3"
                  }
                >
                  <div className={"font-bold text-blue-200"}>Core Priority</div>
                  <div className={"text-white font-semibold mt-0.5"}>
                    Education, Hospitals &amp; Ration Aid
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className={
          "py-20 bg-slate-50 bg-grid-pattern border-t border-slate-200/70"
        }
      >
        <div className={"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"}>
          <div className={"text-center max-w-3xl mx-auto mb-14"}>
            <span
              className={
                "px-3.5 py-1.5 rounded-full bg-blue-100 text-brand-blue text-xs font-bold uppercase tracking-wider"
              }
            >
              Get Involved
            </span>
            <h2
              className={
                "font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark mt-3"
              }
            >
              Ways to Contribute Your Time, Skills &amp; Partnerships
            </h2>
            <p className={"text-slate-600 mt-3"}>
              Strong communities grow when professionals, institutions, and
              neighbors step forward with practical support.
            </p>
          </div>

          <div className={"grid md:grid-cols-3 gap-8"}>
            <div
              className={
                "bg-white rounded-3xl p-7 shadow-card hover:shadow-card-hover transition-all duration-300 border border-slate-100 flex flex-col"
              }
            >
              <div
                className={
                  "w-14 h-14 rounded-2xl bg-blue-50 text-brand-blue flex items-center justify-center text-2xl mb-5"
                }
              >
                <i className={"fa-solid fa-chalkboard-user"}></i>
              </div>
              <h3
                className={
                  "font-heading text-xl font-extrabold text-brand-dark"
                }
              >
                Schools &amp; Education Partners
              </h3>
              <p
                className={
                  "text-sm text-slate-600 mt-2.5 leading-relaxed flex-1"
                }
              >
                Schools, universities, and educators can partner with KCP to
                extend tuition concessions or teach IT and English skill
                workshops.
              </p>
              <div className={"mt-6 pt-4 border-t border-slate-100"}>
                <Link
                  href={"/contact"}
                  className={
                    "text-xs font-extrabold text-brand-blue hover:text-brand-navy inline-flex items-center gap-1.5"
                  }
                >
                  <span>Partner With Education Desk</span>
                  <i className={"fa-solid fa-arrow-right"}></i>
                </Link>
              </div>
            </div>

            <div
              className={
                "bg-white rounded-3xl p-7 shadow-card hover:shadow-card-hover transition-all duration-300 border border-slate-100 flex flex-col"
              }
            >
              <div
                className={
                  "w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center text-2xl mb-5"
                }
              >
                <i className={"fa-solid fa-user-doctor"}></i>
              </div>
              <h3
                className={
                  "font-heading text-xl font-extrabold text-brand-dark"
                }
              >
                Hospital &amp; Medical Partners
              </h3>
              <p
                className={
                  "text-sm text-slate-600 mt-2.5 leading-relaxed flex-1"
                }
              >
                Hospitals, diagnostic centers, and doctors can join our
                Privilege Card panel or support emergency medical camps.
              </p>
              <div className={"mt-6 pt-4 border-t border-slate-100"}>
                <Link
                  href={"/contact"}
                  className={
                    "text-xs font-extrabold text-emerald-700 hover:text-emerald-900 inline-flex items-center gap-1.5"
                  }
                >
                  <span>Become a Health Partner</span>
                  <i className={"fa-solid fa-arrow-right"}></i>
                </Link>
              </div>
            </div>

            <div
              className={
                "bg-white rounded-3xl p-7 shadow-card hover:shadow-card-hover transition-all duration-300 border border-slate-100 flex flex-col"
              }
            >
              <div
                className={
                  "w-14 h-14 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center text-2xl mb-5"
                }
              >
                <i className={"fa-solid fa-hands-holding-heart"}></i>
              </div>
              <h3
                className={
                  "font-heading text-xl font-extrabold text-brand-dark"
                }
              >
                Ration &amp; Field Volunteers
              </h3>
              <p
                className={
                  "text-sm text-slate-600 mt-2.5 leading-relaxed flex-1"
                }
              >
                Assist KCP teams with monthly ration packing, confidential
                family verification visits, ambulance coordination, and relief
                drives.
              </p>
              <div className={"mt-6 pt-4 border-t border-slate-100"}>
                <Link
                  href={"/contact"}
                  className={
                    "text-xs font-extrabold text-amber-700 hover:text-amber-900 inline-flex items-center gap-1.5"
                  }
                >
                  <span>Sign Up as Volunteer</span>
                  <i className={"fa-solid fa-arrow-right"}></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={"py-20 lg:py-28 bg-white border-t border-slate-100"}>
        <div className={"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"}>
          <div className={"grid lg:grid-cols-12 gap-12 items-center"}>
            <div className={"lg:col-span-6 relative"}>
              <div
                className={
                  "relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
                }
              >
                <FallbackImage
                  alt={"Community Unity"}
                  className={"w-full h-[420px] object-cover"}
                  fallbackSrc={
                    "https://placehold.co/800x600/0B3B8C/FFFFFF?text=Kokan+Help+Foundation"
                  }
                  src={
                    "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=900&q=80"
                  }
                />
              </div>

              <div
                className={
                  "hidden sm:block absolute -bottom-8 -right-6 w-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
                }
              >
                <FallbackImage
                  alt={"Student Education Support"}
                  className={"w-full h-44 object-cover"}
                  fallbackSrc={
                    "https://placehold.co/400x300/1D4ED8/FFFFFF?text=Student+Support"
                  }
                  src={
                    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80"
                  }
                />
              </div>

              <div
                className={
                  "absolute top-6 -left-4 sm:-left-6 bg-brand-navy text-white p-5 rounded-2xl shadow-xl border border-blue-400/30"
                }
              >
                <div
                  className={
                    "font-heading text-3xl font-extrabold text-amber-400"
                  }
                >
                  KCP
                </div>
                <div className={"text-xs font-semibold text-blue-100 mt-1"}>
                  New Initiative
                  <br />
                  For Every Family
                </div>
              </div>
            </div>

            <div className={"lg:col-span-6 space-y-6 lg:pl-6"}>
              <div
                className={
                  "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-brand-blue text-xs font-bold uppercase tracking-wider"
                }
              >
                <i className={"fa-solid fa-handshake-angle"}></i>
                <span>About Kokan Community Pakistan</span>
              </div>
              <h2
                className={
                  "font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark leading-tight"
                }
              >
                Created by Kokan Help Foundation to Serve Members Across Every
                Community
              </h2>
              <p className={"text-slate-600 leading-relaxed"}>
                Across Karachi and Pakistan, Kokani families are spread across
                many local neighborhoods and small community circles—including{" "}
                <strong>Bahadurabad Kokan</strong>,{" "}
                <strong>Kokan Sahara</strong>, and others. Because support was
                scattered, many deserving households struggled to find a single
                place to apply for education or medical relief.
              </p>
              <p className={"text-slate-600 leading-relaxed"}>
                To bridge this gap, <strong>Kokan Help Foundation</strong>{" "}
                created <strong>Kokan Community Pakistan</strong>—a dedicated
                new community where members from any community can apply for our{" "}
                <strong>Privilege Discount Card</strong> and receive ration,
                food, healthcare, and emergency assistance with dignity.
              </p>
              <div className={"grid sm:grid-cols-2 gap-4 pt-2"}>
                <div
                  className={
                    "p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3.5"
                  }
                >
                  <div
                    className={
                      "w-10 h-10 rounded-xl bg-blue-100 text-brand-blue flex items-center justify-center shrink-0"
                    }
                  >
                    <i className={"fa-solid fa-users-viewfinder"}></i>
                  </div>
                  <div>
                    <h4 className={"font-bold text-brand-dark text-sm"}>
                      Open to Every Community
                    </h4>
                    <p className={"text-xs text-slate-500 mt-1"}>
                      Families from any local group are welcome to register and
                      apply for support.
                    </p>
                  </div>
                </div>
                <div
                  className={
                    "p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3.5"
                  }
                >
                  <div
                    className={
                      "w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0"
                    }
                  >
                    <i className={"fa-solid fa-id-card"}></i>
                  </div>
                  <div>
                    <h4 className={"font-bold text-brand-dark text-sm"}>
                      KCP Discount Card Access
                    </h4>
                    <p className={"text-xs text-slate-500 mt-1"}>
                      One Privilege Card unlocks concessions at schools,
                      universities, and hospitals.
                    </p>
                  </div>
                </div>
              </div>
              <div className={"pt-3 flex flex-wrap gap-4"}>
                <Link
                  href={"/about"}
                  className={
                    "px-6 py-3.5 rounded-xl bg-brand-dark hover:bg-brand-blue text-white font-bold text-sm transition"
                  }
                >
                  Read More About KCP
                </Link>
                <Link
                  href={"/privilege-card"}
                  className={
                    "px-6 py-3.5 rounded-xl border border-slate-300 hover:border-brand-blue text-brand-dark font-bold text-sm transition"
                  }
                >
                  Apply for Discount Card
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className={
          "py-20 bg-slate-50 bg-grid-pattern border-y border-slate-200/70"
        }
      >
        <div className={"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"}>
          <div className={"text-center max-w-3xl mx-auto mb-14"}>
            <span
              className={
                "px-3.5 py-1.5 rounded-full bg-blue-100 text-brand-blue text-xs font-bold uppercase tracking-wider"
              }
            >
              What Kokan Help Foundation Offers
            </span>
            <h2
              className={
                "font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark mt-3"
              }
            >
              Comprehensive Welfare &amp; Discount Card Programs
            </h2>
            <p className={"text-slate-600 mt-3"}>
              Delivered by Kokan Help Foundation to uplift needy families,
              students, and patients across our entire community network.
            </p>
          </div>
          <div className={"grid md:grid-cols-2 lg:grid-cols-3 gap-8"}>
            <div
              className={
                "bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-slate-100 group flex flex-col"
              }
            >
              <div className={"relative h-52 overflow-hidden"}>
                <FallbackImage
                  alt={"School & University Fee Concessions"}
                  className={
                    "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  }
                  fallbackSrc={
                    "https://placehold.co/600x400/0B3B8C/FFFFFF?text=Education+Concessions"
                  }
                  src={
                    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80"
                  }
                />
                <div
                  className={
                    "absolute top-4 left-4 px-3 py-1 rounded-full bg-brand-blue text-white text-xs font-bold"
                  }
                >
                  KCP Education Support
                </div>
              </div>
              <div className={"p-7 flex-1 flex flex-col"}>
                <div
                  className={
                    "w-12 h-12 rounded-2xl bg-blue-50 text-brand-blue flex items-center justify-center text-xl -mt-12 relative z-10 border-4 border-white shadow"
                  }
                >
                  <i className={"fa-solid fa-graduation-cap"}></i>
                </div>
                <h3
                  className={
                    "font-heading text-xl font-extrabold text-brand-dark mt-4"
                  }
                >
                  School &amp; University Fee Concessions
                </h3>
                <p
                  className={
                    "text-sm text-slate-600 mt-2.5 leading-relaxed flex-1"
                  }
                >
                  Privilege Card holders receive verified tuition fee
                  concessions at partner schools, colleges, and universities,
                  helping deserving students continue their studies without
                  interruption.
                </p>
                <div
                  className={
                    "mt-5 pt-4 border-t border-slate-100 flex items-center justify-between"
                  }
                >
                  <span className={"text-xs font-bold text-brand-blue"}>
                    Schools &amp; Universities Panel
                  </span>
                  <Link
                    href={"/privilege-card"}
                    className={
                      "text-xs font-extrabold text-brand-dark hover:text-brand-blue flex items-center gap-1"
                    }
                  >
                    Apply Now <i className={"fa-solid fa-arrow-right"}></i>
                  </Link>
                </div>
              </div>
            </div>

            <div
              className={
                "bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-slate-100 group flex flex-col"
              }
            >
              <div className={"relative h-52 overflow-hidden"}>
                <FallbackImage
                  alt={"Hospital & Diagnostic Discounts"}
                  className={
                    "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  }
                  fallbackSrc={
                    "https://placehold.co/600x400/059669/FFFFFF?text=Hospital+Discounts"
                  }
                  src={
                    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80"
                  }
                />
                <div
                  className={
                    "absolute top-4 left-4 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold"
                  }
                >
                  KCP Healthcare Desk
                </div>
              </div>
              <div className={"p-7 flex-1 flex flex-col"}>
                <div
                  className={
                    "w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center text-xl -mt-12 relative z-10 border-4 border-white shadow"
                  }
                >
                  <i className={"fa-solid fa-hospital"}></i>
                </div>
                <h3
                  className={
                    "font-heading text-xl font-extrabold text-brand-dark mt-4"
                  }
                >
                  Hospital &amp; Diagnostic Discounts
                </h3>
                <p
                  className={
                    "text-sm text-slate-600 mt-2.5 leading-relaxed flex-1"
                  }
                >
                  Discounts on OPD consultations, laboratory tests, maternity
                  care, surgeries, and emergency medical supplies through our
                  partner hospitals and medical clinics.
                </p>
                <div
                  className={
                    "mt-5 pt-4 border-t border-slate-100 flex items-center justify-between"
                  }
                >
                  <span className={"text-xs font-bold text-emerald-700"}>
                    Partner Hospitals &amp; Labs
                  </span>
                  <Link
                    href={"/privilege-card"}
                    className={
                      "text-xs font-extrabold text-brand-dark hover:text-emerald-700 flex items-center gap-1"
                    }
                  >
                    Get Card <i className={"fa-solid fa-arrow-right"}></i>
                  </Link>
                </div>
              </div>
            </div>

            <div
              className={
                "bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-slate-100 group flex flex-col"
              }
            >
              <div className={"relative h-52 overflow-hidden"}>
                <FallbackImage
                  alt={"Monthly Ration & Food Drives"}
                  className={
                    "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  }
                  fallbackSrc={
                    "https://placehold.co/600x400/D97706/FFFFFF?text=Ration+Distribution"
                  }
                  src={
                    "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=800&q=80"
                  }
                />
                <div
                  className={
                    "absolute top-4 left-4 px-3 py-1 rounded-full bg-amber-600 text-white text-xs font-bold"
                  }
                >
                  Kokan Help Foundation
                </div>
              </div>
              <div className={"p-7 flex-1 flex flex-col"}>
                <div
                  className={
                    "w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center text-xl -mt-12 relative z-10 border-4 border-white shadow"
                  }
                >
                  <i className={"fa-solid fa-box-open"}></i>
                </div>
                <h3
                  className={
                    "font-heading text-xl font-extrabold text-brand-dark mt-4"
                  }
                >
                  Monthly Ration &amp; Food Security
                </h3>
                <p
                  className={
                    "text-sm text-slate-600 mt-2.5 leading-relaxed flex-1"
                  }
                >
                  Confidential delivery of complete monthly grocery ration bags
                  and essential household items to needy families, widows, and
                  daily-wage earners.
                </p>
                <div
                  className={
                    "mt-5 pt-4 border-t border-slate-100 flex items-center justify-between"
                  }
                >
                  <span className={"text-xs font-bold text-amber-700"}>
                    1,200+ Families Monthly
                  </span>
                  <Link
                    href={"/welfare"}
                    className={
                      "text-xs font-extrabold text-brand-dark hover:text-amber-700 flex items-center gap-1"
                    }
                  >
                    Learn More <i className={"fa-solid fa-arrow-right"}></i>
                  </Link>
                </div>
              </div>
            </div>

            <div
              className={
                "bg-white rounded-3xl p-7 shadow-card hover:shadow-card-hover transition-all duration-300 border border-slate-100 flex flex-col"
              }
            >
              <div
                className={
                  "w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center text-2xl mb-5"
                }
              >
                <i className={"fa-solid fa-truck-medical"}></i>
              </div>
              <h3
                className={
                  "font-heading text-xl font-extrabold text-brand-dark"
                }
              >
                Ambulance &amp; Emergency Medical Aid
              </h3>
              <p
                className={
                  "text-sm text-slate-600 mt-2.5 leading-relaxed flex-1"
                }
              >
                Timely ambulance transport for patients in urgent need alongside
                emergency medical supplies and hospital coordination across
                Karachi.
              </p>
              <div
                className={
                  "mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500"
                }
              >
                <span>KCP Emergency Response</span>
                <span className={"text-rose-600"}>24/7 Helpline Active</span>
              </div>
            </div>

            <div
              className={
                "bg-white rounded-3xl p-7 shadow-card hover:shadow-card-hover transition-all duration-300 border border-slate-100 flex flex-col"
              }
            >
              <div
                className={
                  "w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center text-2xl mb-5"
                }
              >
                <i className={"fa-solid fa-laptop-code"}></i>
              </div>
              <h3
                className={
                  "font-heading text-xl font-extrabold text-brand-dark"
                }
              >
                IT &amp; English Language Institute
              </h3>
              <p
                className={
                  "text-sm text-slate-600 mt-2.5 leading-relaxed flex-1"
                }
              >
                Empowering community youth with practical training in Graphic
                Design, computing, CPISM, and English communication for
                sustainable careers.
              </p>
              <div
                className={
                  "mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500"
                }
              >
                <span>KCP Skill Development</span>
                <span className={"text-indigo-700"}>Youth Training Wing</span>
              </div>
            </div>

            <div
              className={
                "bg-white rounded-3xl p-7 shadow-card hover:shadow-card-hover transition-all duration-300 border border-slate-100 flex flex-col"
              }
            >
              <div
                className={
                  "w-14 h-14 rounded-2xl bg-blue-50 text-brand-blue flex items-center justify-center text-2xl mb-5"
                }
              >
                <i className={"fa-solid fa-hand-holding-medical"}></i>
              </div>
              <h3
                className={
                  "font-heading text-xl font-extrabold text-brand-dark"
                }
              >
                Financial Relief &amp; Burial Services
              </h3>
              <p
                className={
                  "text-sm text-slate-600 mt-2.5 leading-relaxed flex-1"
                }
              >
                Direct emergency financial assistance for sudden hardships,
                senior citizen support, and respectful Kafan &amp; Dafan burial
                services for grieving families.
              </p>
              <div
                className={
                  "mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500"
                }
              >
                <span>KCP Humanitarian Desk</span>
                <span className={"text-brand-blue"}>Dignified Care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className={
          "py-20 lg:py-28 bg-brand-navy text-white relative overflow-hidden"
        }
      >
        <div className={"absolute inset-0 opacity-10 bg-grid-pattern"}></div>
        <div className={"relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"}>
          <div className={"grid lg:grid-cols-12 gap-12 items-center"}>
            <div className={"lg:col-span-7 space-y-6"}>
              <span
                className={
                  "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-wider"
                }
              >
                <i className={"fa-solid fa-star"}></i>
                <span>Flagship KCP Community Benefit</span>
              </span>
              <h2
                className={
                  "font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight"
                }
              >
                Kokan Community Pakistan{" "}
                <span className={"text-amber-400"}>
                  Privilege Discount Card
                </span>
              </h2>
              <p
                className={"text-blue-100 text-base sm:text-lg leading-relaxed"}
              >
                Created by <strong>Kokan Help Foundation</strong> for members of
                every community. Whether you belong to{" "}
                <strong>Kokan Help Foundation</strong>,{" "}
                <strong>Bahadurabad Kokan</strong>,{" "}
                <strong>Kokan Sahara</strong>, or another local circle, simply
                submit the application form to receive your verified discount
                card for schools, universities, and hospitals.
              </p>

              <div className={"grid sm:grid-cols-2 gap-4 pt-2"}>
                <div
                  className={
                    "bg-white/10 border border-white/15 rounded-2xl p-4"
                  }
                >
                  <div
                    className={"flex items-center gap-3 font-bold text-white"}
                  >
                    <i
                      className={
                        "fa-solid fa-building-columns text-amber-400 text-lg"
                      }
                    ></i>
                    <span>Schools &amp; Universities</span>
                  </div>
                  <p className={"text-xs text-blue-200 mt-1.5"}>
                    25% to 75% tuition fee concessions at partner schools,
                    colleges, and universities.
                  </p>
                </div>
                <div
                  className={
                    "bg-white/10 border border-white/15 rounded-2xl p-4"
                  }
                >
                  <div
                    className={"flex items-center gap-3 font-bold text-white"}
                  >
                    <i
                      className={
                        "fa-solid fa-stethoscope text-emerald-400 text-lg"
                      }
                    ></i>
                    <span>Hospitals &amp; Diagnostics</span>
                  </div>
                  <p className={"text-xs text-blue-200 mt-1.5"}>
                    Up to 50% off on OPD consultations, lab tests, X-ray,
                    ultrasound &amp; surgeries.
                  </p>
                </div>
                <div
                  className={
                    "bg-white/10 border border-white/15 rounded-2xl p-4"
                  }
                >
                  <div
                    className={"flex items-center gap-3 font-bold text-white"}
                  >
                    <i
                      className={
                        "fa-solid fa-hand-holding-droplet text-rose-400 text-lg"
                      }
                    ></i>
                    <span>Blood Banks &amp; Pharmacies</span>
                  </div>
                  <p className={"text-xs text-blue-200 mt-1.5"}>
                    Priority blood arrangement support &amp; verified pharmacy
                    medicine discounts.
                  </p>
                </div>
                <div
                  className={
                    "bg-white/10 border border-white/15 rounded-2xl p-4"
                  }
                >
                  <div
                    className={"flex items-center gap-3 font-bold text-white"}
                  >
                    <i
                      className={
                        "fa-solid fa-basket-shopping text-blue-300 text-lg"
                      }
                    ></i>
                    <span>Ration &amp; Essential Aid</span>
                  </div>
                  <p className={"text-xs text-blue-200 mt-1.5"}>
                    Monthly staple ration packs and urgent relief for verified
                    needy families.
                  </p>
                </div>
              </div>

              <div
                className={
                  "bg-slate-900/70 border border-white/15 rounded-2xl p-5 space-y-4"
                }
              >
                <div
                  className={
                    "text-xs font-bold uppercase tracking-wider text-blue-300"
                  }
                >
                  How Card Application Works:
                </div>
                <div className={"grid sm:grid-cols-3 gap-4 text-xs"}>
                  <div className={"flex items-start gap-2.5"}>
                    <span
                      className={
                        "w-6 h-6 rounded-full bg-brand-royal text-white font-bold flex items-center justify-center shrink-0"
                      }
                    >
                      1
                    </span>
                    <div>
                      <strong className={"text-white block"}>
                        Submit Online Form
                      </strong>
                      <span className={"text-slate-300"}>
                        Fill in your details &amp; upload your photo.
                      </span>
                    </div>
                  </div>
                  <div className={"flex items-start gap-2.5"}>
                    <span
                      className={
                        "w-6 h-6 rounded-full bg-amber-500 text-brand-dark font-bold flex items-center justify-center shrink-0"
                      }
                    >
                      2
                    </span>
                    <div>
                      <strong className={"text-white block"}>
                        KCP Admin Verification
                      </strong>
                      <span className={"text-slate-300"}>
                        Our admins review &amp; verify your request.
                      </span>
                    </div>
                  </div>
                  <div className={"flex items-start gap-2.5"}>
                    <span
                      className={
                        "w-6 h-6 rounded-full bg-emerald-500 text-white font-bold flex items-center justify-center shrink-0"
                      }
                    >
                      3
                    </span>
                    <div>
                      <strong className={"text-white block"}>
                        Card Ready &amp; Active
                      </strong>
                      <span className={"text-slate-300"}>
                        Receive your official card &amp; use discounts.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"pt-2 flex flex-wrap gap-4"}>
                <Link
                  href={"/privilege-card"}
                  className={
                    "px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-brand-dark font-extrabold text-base shadow-xl transition flex items-center gap-2.5"
                  }
                >
                  <i className={"fa-solid fa-file-signature"}></i>
                  <span>Apply for Discount Card</span>
                </Link>
                <Link
                  href={"/welfare"}
                  className={
                    "px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm transition"
                  }
                >
                  Explore Welfare Programs
                </Link>
              </div>
            </div>

            <div className={"lg:col-span-5"}>
              <div className={"relative mx-auto max-w-md"}>
                <div
                  className={
                    "absolute -inset-4 bg-gradient-to-r from-blue-500 to-amber-500 rounded-3xl blur-2xl opacity-30"
                  }
                ></div>

                {/*  <div
                  className={
                    "relative privilege-card-bg rounded-3xl p-7 border border-white/25 shadow-privilege space-y-6"
                  }
                >
                  <div className={"flex items-center justify-between"}>
                    <div className={"flex items-center gap-2.5"}>
                      <div
                        className={
                          "w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-amber-400"
                        }
                      >
                        <i
                          className={"fa-solid fa-hands-holding-circle text-xl"}
                        ></i>
                      </div>
                      <div>
                        <div
                          className={
                            "text-xs font-bold tracking-wider uppercase text-blue-200"
                          }
                        >
                          Kokan Community Pakistan
                        </div>
                        <div className={"text-[11px] text-slate-300"}>
                          By Kokan Help Foundation
                        </div>
                      </div>
                    </div>
                    <span
                      className={
                        "px-3 py-1 rounded-full bg-amber-400 text-brand-dark text-[11px] font-extrabold"
                      }
                    >
                      PRIVILEGE CARD
                    </span>
                  </div>

                  <div className={"flex items-center justify-between py-2"}>
                    <div
                      className={
                        "w-12 h-9 rounded-lg bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 border border-amber-200/60 flex items-center justify-center"
                      }
                    >
                      <div
                        className={
                          "w-8 h-5 border border-amber-900/40 rounded-sm"
                        }
                      ></div>
                    </div>
                    <div className={"text-right"}>
                      <div className={"text-[10px] uppercase text-blue-300"}>
                        Community Eligibility
                      </div>
                      <div className={"text-xs font-bold text-white"}>
                        Open to All Kokani Communities
                      </div>
                    </div>
                  </div>
                  <div>
                    <div
                      className={
                        "font-mono text-xl sm:text-2xl tracking-widest text-white font-bold"
                      }
                    >
                      KCP • 8810 • 2026 • 0194
                    </div>
                  </div>
                  <div
                    className={
                      "flex items-end justify-between pt-2 border-t border-white/15"
                    }
                  >
                    <div>
                      <div className={"text-[10px] uppercase text-blue-300"}>
                        Card Holder
                      </div>
                      <div
                        className={
                          "font-heading font-bold text-base text-white"
                        }
                      >
                        MUHAMMAD TARIQ KOKANI
                      </div>
                      <div className={"text-[11px] text-emerald-300 mt-0.5"}>
                        ● Verified Member • Schools, Universities &amp;
                        Hospitals
                      </div>
                    </div>
                    <div
                      className={
                        "bg-white p-2 rounded-xl text-brand-dark shadow"
                      }
                    >
                      <i className={"fa-solid fa-qrcode text-3xl"}></i>
                    </div>
                  </div>
                </div> */}
                <div className="relative overflow-hidden rounded-3xl border border-white/25 shadow-privilege w-full">
                  <style>{`
    @keyframes cardBackFade {
      0%, 45% { opacity: 0; }
      50%, 95% { opacity: 1; }
      100% { opacity: 0; }
    }
    .card-back-fade {
      animation: cardBackFade 6s ease-in-out infinite;
    }
    .card-fade-wrapper:hover .card-back-fade {
      animation-play-state: paused;
    }
  `}</style>

                  <div className="card-fade-wrapper relative">
                    <img
                      src="/card_front.png"
                      alt="Kokan Community Pakistan Discount Card - Front"
                      className="w-full h-auto object-contain block"
                    />
                    <img
                      src="/card_back.png"
                      alt="Kokan Community Pakistan Discount Card - Back"
                      className="card-back-fade absolute inset-0 w-full h-full object-contain"
                    />
                  </div>
                </div>

                <div
                  className={
                    "mt-6 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 text-center"
                  }
                >
                  <div className={"text-xs text-blue-200 font-semibold mb-2"}>
                    Discounts Accepted At Partner Institutes Including:
                  </div>
                  <div
                    className={
                      "flex flex-wrap justify-center gap-2 text-[11px] font-bold text-white"
                    }
                  >
                    <span className={"px-2.5 py-1 rounded-md bg-white/10"}>
                      Partner Schools
                    </span>
                    <span className={"px-2.5 py-1 rounded-md bg-white/10"}>
                      Partner Universities
                    </span>
                    <span className={"px-2.5 py-1 rounded-md bg-white/10"}>
                      Hospitals &amp; Clinics
                    </span>
                    <span className={"px-2.5 py-1 rounded-md bg-white/10"}>
                      Diagnostic Labs
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectsShowcase />

      <section className={"py-20 bg-slate-50 border-t border-slate-200/70"}>
        <div className={"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"}>
          <div
            className={
              "flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
            }
          >
            <div>
              <span
                className={
                  "px-3.5 py-1.5 rounded-full bg-blue-100 text-brand-blue text-xs font-bold uppercase tracking-wider"
                }
              >
                Core Leadership &amp; Admins
              </span>
              <h2
                className={
                  "font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark mt-3"
                }
              >
                Close Members &amp; Community Admins
              </h2>
              <p className={"text-slate-600 mt-2"}>
                Meet the core administrators working alongside our founder to
                verify Discount Card applications and coordinate family relief.
              </p>
            </div>
            <Link
              href={"/contact"}
              className={
                "px-6 py-3 rounded-xl bg-brand-blue hover:bg-brand-navy text-white font-bold text-sm transition self-start md:self-auto"
              }
            >
              Contact Admin Desk →
            </Link>
          </div>
          <div
            className={"grid sm:grid-cols-2 lg:grid-cols-4 gap-6"}
            id={"home-members-preview"}
          >
            <div
              className={
                "bg-white rounded-3xl p-6 shadow-card border border-slate-100 hover:shadow-card-hover transition text-center flex flex-col items-center"
              }
            >
              <div
                className={
                  "w-16 h-16 rounded-2xl bg-brand-dark text-white font-heading font-extrabold text-xl flex items-center justify-center shadow-md mb-4"
                }
              >
                HK
              </div>
              <span
                className={
                  "px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold mb-2"
                }
              >
                Owner &amp; Founder
              </span>
              <h4
                className={
                  "font-heading font-extrabold text-base text-brand-dark"
                }
              >
                Muhammad Haris Kokani
              </h4>
              <p className={"text-xs font-semibold text-brand-royal mt-1"}>
                Founder • Kokan Help Foundation
              </p>
              <div
                className={
                  "mt-4 pt-3 border-t border-slate-100 w-full text-xs text-slate-500 flex items-center justify-center gap-2"
                }
              >
                <i className={"fa-solid fa-phone text-emerald-600"}></i>
                <span>0330-2262264</span>
              </div>
            </div>

            <div
              className={
                "bg-white rounded-3xl p-6 shadow-card border border-slate-100 hover:shadow-card-hover transition text-center flex flex-col items-center"
              }
            >
              <div
                className={
                  "w-16 h-16 rounded-2xl bg-brand-blue text-white font-heading font-extrabold text-xl flex items-center justify-center shadow-md mb-4"
                }
              >
                SM
              </div>
              <span
                className={
                  "px-3 py-1 rounded-full bg-blue-100 text-brand-blue text-[11px] font-bold mb-2"
                }
              >
                Core Admin
              </span>
              <h4
                className={
                  "font-heading font-extrabold text-base text-brand-dark"
                }
              >
                Salman Ahmed Mukadam
              </h4>
              <p className={"text-xs font-semibold text-brand-royal mt-1"}>
                Senior Card &amp; Verification Admin
              </p>
              <div
                className={
                  "mt-4 pt-3 border-t border-slate-100 w-full text-xs text-slate-500 flex items-center justify-center gap-2"
                }
              >
                <i className={"fa-solid fa-phone text-emerald-600"}></i>
                <span>0333-3559144</span>
              </div>
            </div>

            <div
              className={
                "bg-white rounded-3xl p-6 shadow-card border border-slate-100 hover:shadow-card-hover transition text-center flex flex-col items-center"
              }
            >
              <div
                className={
                  "w-16 h-16 rounded-2xl bg-amber-600 text-white font-heading font-extrabold text-xl flex items-center justify-center shadow-md mb-4"
                }
              >
                TP
              </div>
              <span
                className={
                  "px-3 py-1 rounded-full bg-blue-100 text-brand-blue text-[11px] font-bold mb-2"
                }
              >
                Core Admin
              </span>
              <h4
                className={
                  "font-heading font-extrabold text-base text-brand-dark"
                }
              >
                Tariq Mahmood Parkar
              </h4>
              <p className={"text-xs font-semibold text-brand-royal mt-1"}>
                Ration &amp; Family Relief Coordinator
              </p>
              <div
                className={
                  "mt-4 pt-3 border-t border-slate-100 w-full text-xs text-slate-500 flex items-center justify-center gap-2"
                }
              >
                <i className={"fa-solid fa-phone text-emerald-600"}></i>
                <span>0321-8200222</span>
              </div>
            </div>

            <div
              className={
                "bg-white rounded-3xl p-6 shadow-card border border-slate-100 hover:shadow-card-hover transition text-center flex flex-col items-center"
              }
            >
              <div
                className={
                  "w-16 h-16 rounded-2xl bg-emerald-700 text-white font-heading font-extrabold text-xl flex items-center justify-center shadow-md mb-4"
                }
              >
                FD
              </div>
              <span
                className={
                  "px-3 py-1 rounded-full bg-blue-100 text-brand-blue text-[11px] font-bold mb-2"
                }
              >
                Core Admin
              </span>
              <h4
                className={
                  "font-heading font-extrabold text-base text-brand-dark"
                }
              >
                Dr. Farhan Ahmed Dalvi
              </h4>
              <p className={"text-xs font-semibold text-brand-royal mt-1"}>
                Hospital &amp; Medical Aid Admin
              </p>
              <div
                className={
                  "mt-4 pt-3 border-t border-slate-100 w-full text-xs text-slate-500 flex items-center justify-center gap-2"
                }
              >
                <i className={"fa-solid fa-phone text-emerald-600"}></i>
                <span>0300-8255712</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={"py-20 bg-white"}>
        <div className={"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"}>
          <div className={"text-center max-w-2xl mx-auto mb-14"}>
            <span
              className={
                "px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider"
              }
            >
              Community Voices
            </span>
            <h2
              className={
                "font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark mt-3"
              }
            >
              How KCP&apos;s New Community Platform Supports Families
            </h2>
          </div>
          <div className={"grid md:grid-cols-3 gap-8"}>
            <div
              className={
                "p-8 rounded-3xl bg-slate-50 border border-slate-100 space-y-4"
              }
            >
              <div className={"flex text-amber-400 text-sm gap-1"}>
                <i className={"fa-solid fa-star"}></i>
                <i className={"fa-solid fa-star"}></i>
                <i className={"fa-solid fa-star"}></i>
                <i className={"fa-solid fa-star"}></i>
                <i className={"fa-solid fa-star"}></i>
              </div>
              <p className={"text-slate-700 text-sm leading-relaxed italic"}>
                &ldquo;Even though my family lives near Bahadurabad, Kokan Help
                Foundation welcomed us into Kokan Community Pakistan. With our
                Discount Card, my son received university fee relief and my
                mother&apos;s hospital checkups became affordable.&rdquo;
              </p>
              <div
                className={
                  "pt-3 border-t border-slate-200/70 flex items-center gap-3"
                }
              >
                <div
                  className={
                    "w-10 h-10 rounded-full bg-brand-blue text-white font-bold flex items-center justify-center"
                  }
                >
                  AK
                </div>
                <div>
                  <div className={"font-bold text-sm text-brand-dark"}>
                    Abdul Karim Mukadam
                  </div>
                  <div className={"text-xs text-slate-500"}>
                    Discount Cardholder • Gulshan-e-Iqbal
                  </div>
                </div>
              </div>
            </div>
            <div
              className={
                "p-8 rounded-3xl bg-slate-50 border border-slate-100 space-y-4"
              }
            >
              <div className={"flex text-amber-400 text-sm gap-1"}>
                <i className={"fa-solid fa-star"}></i>
                <i className={"fa-solid fa-star"}></i>
                <i className={"fa-solid fa-star"}></i>
                <i className={"fa-solid fa-star"}></i>
                <i className={"fa-solid fa-star"}></i>
              </div>
              <p className={"text-slate-700 text-sm leading-relaxed italic"}>
                &ldquo;Kokan Help Foundation delivers our monthly ration package
                and essential kitchen supplies directly to our home with utmost
                respect and privacy. Their support gives elderly families peace
                of mind.&rdquo;
              </p>
              <div
                className={
                  "pt-3 border-t border-slate-200/70 flex items-center gap-3"
                }
              >
                <div
                  className={
                    "w-10 h-10 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center"
                  }
                >
                  ZB
                </div>
                <div>
                  <div className={"font-bold text-sm text-brand-dark"}>
                    Zainab Bi Parkar
                  </div>
                  <div className={"text-xs text-slate-500"}>
                    Senior Citizen Beneficiary • Saddar
                  </div>
                </div>
              </div>
            </div>
            <div
              className={
                "p-8 rounded-3xl bg-slate-50 border border-slate-100 space-y-4"
              }
            >
              <div className={"flex text-amber-400 text-sm gap-1"}>
                <i className={"fa-solid fa-star"}></i>
                <i className={"fa-solid fa-star"}></i>
                <i className={"fa-solid fa-star"}></i>
                <i className={"fa-solid fa-star"}></i>
                <i className={"fa-solid fa-star"}></i>
              </div>
              <p className={"text-slate-700 text-sm leading-relaxed italic"}>
                &ldquo;Having one digital Privilege Card system created by KCP
                means deserving patients from any neighborhood or Kokani circle
                can be verified fast for hospital discounts and ambulance
                assistance.&rdquo;
              </p>
              <div
                className={
                  "pt-3 border-t border-slate-200/70 flex items-center gap-3"
                }
              >
                <div
                  className={
                    "w-10 h-10 rounded-full bg-amber-600 text-white font-bold flex items-center justify-center"
                  }
                >
                  DF
                </div>
                <div>
                  <div className={"font-bold text-sm text-brand-dark"}>
                    Dr. Farhan Dalvi
                  </div>
                  <div className={"text-xs text-slate-500"}>
                    Medical Panel Coordinator • North Karachi
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection />

      <Footer />
    </>
  );
}
