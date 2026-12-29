import Image from "next/image";
import Link from "next/link";

const FOOTER_COMMUNITIES = [
  {
    href: "/communities/khf",
    label: "Kokan Help Foundation (Founder)",
    hoverClass: "hover:text-amber-400",
    iconClass: "text-amber-400",
  },
  {
    href: "/communities/landhi",
    label: "Kokan Community Landhi",
    hoverClass: "hover:text-emerald-400",
    iconClass: "text-emerald-400",
  },
  {
    href: "/communities",
    label: "Join KCP With Your Community",
    hoverClass: "hover:text-blue-400",
    iconClass: "text-blue-400",
  },
  {
    href: "/privilege-card",
    label: "Apply for Family Discount Card",
    hoverClass: "hover:text-white",
    iconClass: "text-slate-400",
  },
];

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
              Started by Kokan Help Foundation (KHF) as a welcoming platform
              where area-wise Kokani communities across Pakistan can join
              together to serve families with the Family Support Discount Card.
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
              Pages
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
                  Welfare Services
                </Link>
              </li>
              {/*  <li>
                <Link href="/history" className="hover:text-white transition">
                  Our History
                </Link>
              </li> */}
              <li>
                <Link href="/members" className="hover:text-white transition">
                  KCP Members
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
              Communities
            </h4>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_COMMUNITIES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`${item.hoverClass} transition flex items-center gap-2`}
                  >
                    <i
                      className={`fa-solid fa-angle-right text-xs ${item.iconClass}`}
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Helpline &amp; Desk
            </h4>
            <p className="text-xs text-slate-400">
              Need Family Support Discount Card guidance, university concession
              details, or want your community to join KCP?
            </p>
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="text-xs text-blue-400 font-semibold">
                KCP Support &amp; Card Desk
              </div>
              <div className="font-heading font-extrabold text-base text-white">
                0330-2262264 / 0343-3089373 / 0345-2410332
              </div>
              <div className="text-[11px] text-slate-400">
                Al Raheem Arcade, Sector 10, North Karachi
              </div>
            </div>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © {new Date()?.getFullYear() || 2027} Kokan Community Pakistan — An
            Initiative Created by Kokan Help Foundation.
          </div>
          <div>
            Non-Profit Social Welfare Community • North Karachi, Pakistan
          </div>
        </div>
      </div>
    </footer>
  );
}
