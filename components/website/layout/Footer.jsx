import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-brand-dark text-slate-300 pt-16 pb-8 border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-4">
              <Image
                src="/logo.png"
                alt="Kokan Community Pakistan"
                width={160}
                height={160}
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0 drop-shadow-md"
              />
              <div>
                <div className="font-heading font-extrabold text-lg text-white leading-none">
                  KOKAN COMMUNITY
                </div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mt-1">
                  An Initiative by Kokan Help Foundation
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Created by Kokan Help Foundation to bring members of Bahadurabad
              Kokan, Kokan Sahara, and other local communities onto one welfare
              platform—providing Discount Cards for schools, universities, and
              hospitals alongside ration and essential family aid.
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href="#footer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-brand-royal text-white flex items-center justify-center transition"
              >
                <i className="fa-brands fa-facebook-f" />
              </a>
              <a
                href="#footer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-brand-royal text-white flex items-center justify-center transition"
              >
                <i className="fa-brands fa-instagram" />
              </a>
              <a
                href="#footer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-600 text-white flex items-center justify-center transition"
              >
                <i className="fa-brands fa-whatsapp" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About KCP &amp; Vision
                </Link>
              </li>
              <li>
                <Link href="/welfare" className="hover:text-white transition">
                  Welfare Programs
                </Link>
              </li>
              <li>
                <Link href="/history" className="hover:text-white transition">
                  Our History
                </Link>
              </li>
              <li>
                <Link href="/members" className="hover:text-white transition">
                  Owner, Admins &amp; Members
                </Link>
              </li>
              <li>
                <Link
                  href="/privilege-card"
                  className="text-amber-400 hover:text-amber-300 font-semibold transition"
                >
                  Discount Card Form
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Communities Included
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/communities/foundation"
                  className="hover:text-amber-400 transition flex items-center gap-2"
                >
                  <i className="fa-solid fa-angle-right text-xs text-amber-400" />
                  Kokan Help Foundation (Founder)
                </Link>
              </li>
              <li>
                <Link
                  href="/communities/bahadurabad"
                  className="hover:text-blue-400 transition flex items-center gap-2"
                >
                  <i className="fa-solid fa-angle-right text-xs text-blue-400" />
                  Bahadurabad Kokan
                </Link>
              </li>
              <li>
                <Link
                  href="/communities/sahara"
                  className="hover:text-emerald-400 transition flex items-center gap-2"
                >
                  <i className="fa-solid fa-angle-right text-xs text-emerald-400" />
                  Kokan Sahara
                </Link>
              </li>
              <li>
                <Link
                  href="/privilege-card"
                  className="hover:text-white transition flex items-center gap-2"
                >
                  <i className="fa-solid fa-angle-right text-xs text-slate-400" />
                  Apply for Discount Card
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              24/7 Helpline &amp; Desk
            </h4>
            <p className="text-xs text-slate-400">
              Need ambulance support, ration assistance, burial aid, or discount
              card guidance?
            </p>
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="text-xs text-blue-400 font-semibold">
                KCP Emergency &amp; Welfare Helpline
              </div>
              <div className="font-heading font-extrabold text-base text-white">
                0330-2262264 / 0333-3559144
              </div>
              <div className="text-[11px] text-slate-400">
                Al Raheem Arcade, Sector 10, North Karachi
              </div>
            </div>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © 2026 Kokan Community Pakistan — An Initiative Created by Kokan
            Help Foundation.
          </div>
          <div>
            Non-Profit Social Welfare Community • North Karachi, Pakistan
          </div>
        </div>
      </div>
    </footer>
  );
}
