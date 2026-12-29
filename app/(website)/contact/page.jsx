import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";
import ContactForm from "@/components/website/ContactForm";
import ScrollReveal from "@/components/website/ScrollReveal";

export const metadata = {
  title: "Contact | Kokan Community Pakistan",
  description:
    "Contact Kokan Community Pakistan (KCP) and Kokan Help Foundation (KHF) for the Family Support Discount Card, institution partnerships, or joining with your community.",
};

// Dynamic contact details — update office address, phones, or email here.
const CONTACT_DETAILS = [
  {
    id: "office",
    icon: "fa-building",
    iconBgClass: "bg-brand-blue",
    title: "Kokan Help Foundation (KHF) Office",
    lines: [
      "Al Raheem Arcade, Sector 10, North Karachi, Pakistan",
      "Phone: 0330-2262264 / 0343-3089373",
    ],
  },
  {
    id: "email",
    icon: "fa-envelope-open-text",
    iconBgClass: "bg-emerald-600",
    title: "Official Email & Inquiries",
    lines: [
      "Kokanhelpfoundation123@gmail.com",
      "For Family Discount Card, Community Joining & Partner MoUs",
    ],
  },
];

export default function Page() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <section className="page-view py-16 bg-white" id="view-contact">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 space-y-6">
                <span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-brand-blue text-xs font-bold uppercase tracking-wider">
                  Get In Touch
                </span>
                <h1 className="font-heading text-4xl font-extrabold text-brand-dark">
                  Connect With Kokan Community Pakistan
                </h1>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Whether you want to apply for the Family Support Discount
                  Card, bring your area-wise community into KCP, or partner your
                  school, laboratory, or medical store with us, our team is
                  ready to connect.
                </p>
                <div className="space-y-4 pt-2">
                  {CONTACT_DETAILS.map((detail, index) => (
                    <ScrollReveal key={detail.id} delay={index * 0.08} yOffset={16}>
                    <div
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-4"
                    >
                      <div
                        className={`w-10 h-10 rounded-xl ${detail.iconBgClass} text-white flex items-center justify-center shrink-0`}
                      >
                        <i className={`fa-solid ${detail.icon}`} />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-brand-dark">
                          {detail.title}
                        </h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {detail.lines.map((line, index) => (
                            <span key={line}>
                              {line}
                              {index < detail.lines.length - 1 && <br />}
                            </span>
                          ))}
                        </p>
                      </div>
                    </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-7 bg-slate-50 rounded-3xl p-8 border border-slate-200/80">
                <h3 className="font-heading text-2xl font-extrabold text-brand-dark mb-6">
                  Send a Message or Partnership Request
                </h3>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
