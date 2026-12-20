import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";
import ContactForm from "@/components/website/ContactForm";

export const metadata = {
  title: "Contact | Kokan Community Pakistan",
  description:
    "Contact Kokan Help Foundation & Kokan Community Pakistan for Privilege Discount Cards, school/university/hospital partnerships, or ration and emergency support.",
};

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
                  Connect With Kokan Help Foundation
                </h1>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Whether you wish to contribute Zakat/Sadaqah, register your
                  school, university, or hospital as a Privilege Discount Card
                  partner, or request ration and emergency welfare assistance,
                  our desk is here to help.
                </p>
                <div className="space-y-4 pt-2">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-blue text-white flex items-center justify-center shrink-0">
                      <i className="fa-solid fa-building" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-brand-dark">
                        Kokan Help Foundation Office
                      </h4>
                      <p className="text-xs text-slate-600 mt-1">
                        Al Raheem Arcade, Sector 10, North Karachi, Pakistan
                        <br />
                        Phone: 0330-2262264 / 0333-3559144
                      </p>
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <i className="fa-solid fa-envelope-open-text" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-brand-dark">
                        Official Email &amp; Welfare Inquiries
                      </h4>
                      <p className="text-xs text-slate-600 mt-1">
                        Email: <strong>kokanhelpfoundation66@gmail.com</strong>
                        <br />
                        For Donations, Zakat, Ration Aid &amp; Institutional MoUs
                      </p>
                    </div>
                  </div>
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
