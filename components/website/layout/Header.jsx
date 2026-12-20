"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Welfare Services", href: "/welfare" },
  /*  { name: "Our History", href: "/history" },
  { name: "Members & Leadership", href: "/members" }, */
  { name: "Contact", href: "/contact" },
];

const communities = [
  {
    name: "Kokan Help Foundation",
    href: "/communities/foundation",
    icon: "fa-hands-holding-circle",
    color: "bg-amber-100 text-amber-700",
  },
  {
    name: "Bahadurabad Kokan",
    href: "/communities/bahadurabad",
    icon: "fa-users",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Kokan Sahara",
    href: "/communities/sahara",
    icon: "fa-hand-holding-heart",
    color: "bg-emerald-100 text-emerald-700",
  },
];

export default function Header() {
  const pathname = usePathname();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);

  // Check whether a navigation item is active
  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  const communityRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        communityRef.current &&
        !communityRef.current.contains(event.target)
      ) {
        setCommunityOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navClass = (href) =>
    `px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
      isActive(href)
        ? "bg-blue-100 text-blue-700"
        : "text-slate-700 hover:text-blue-700 hover:bg-slate-50"
    }`;

  const mobileNavClass = (href) =>
    `block w-full text-left px-4 py-2.5 rounded-xl font-semibold transition ${
      isActive(href)
        ? "bg-blue-100 text-blue-700"
        : "text-slate-800 hover:bg-blue-50"
    }`;

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setCommunityOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        ref={communityRef}
      >
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-left group"
            onClick={closeMobileMenu}
          >
            <Image
              src="/logo.png"
              alt="Kokan Community Pakistan"
              width={128}
              height={128}
              priority
              className="w-14 h-14 sm:w-16 sm:h-16 object-contain drop-shadow-sm group-hover:scale-105 transition-transform"
            />

            <div>
              {/*  <div className="font-heading font-bold text-lg sm:text-[24px] tracking-tight text-brand-dark leading-none">
                KOKAN COMMUNITY Pakistan
              </div> */}
              <h1
                className={
                  "font-heading text-xl sm:text-xl lg:text-xl font-extrabold tracking-tight leading-none"
                }
              >
                <span
                  className={
                    "text-transparent bg-clip-text bg-[linear-gradient(to_right,#071E4A_0%,#60A5FA_30%,#0B3B8C_65%,#FACC15_78%,#D97706_100%)]"
                  }
                >
                  KOKAN COMMUNITY Pakistan
                </span>
              </h1>

              {/*  <div className="text-[11px] font-bold tracking-widest uppercase text-brand-royal mt-1">
                  United Federation
              </div> */}
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.slice(0, 4).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={navClass(item.href)}
              >
                {item.name}
              </Link>
            ))}

            {/* Communities Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setCommunityOpen(!communityOpen)}
                aria-expanded={communityOpen}
                className={`flex items-center gap-1.5 ${navClass("/communities")}`}
              >
                <span>Communities Network</span>

                <i className="fa-solid fa-chevron-down text-xs opacity-75" />
              </button>

              {communityOpen && (
                <div className="absolute right-0 left-auto mt-3 w-72 max-w-[90vw] bg-white rounded-2xl shadow-2xl border border-slate-200 p-2.5 z-50 overflow-hidden">
                  {/* Header */}
                  <div className="p-1 border-b border-slate-100 mb-2 text-center">
                    <p className="text-[13px] font-extrabold uppercase tracking-widest text-brand-navy">
                      Communities Included
                    </p>
                  </div>

                  {/* Community List */}
                  <div className="space-y-1">
                    {communities.map((community) => (
                      <Link
                        key={community.href}
                        href={community.href}
                        onClick={() => setCommunityOpen(false)}
                        className="flex items-center gap-3 w-full px-3 py-3.5 rounded-xl text-left hover:bg-blue-50 transition-all duration-200 group"
                      >
                        {/* Icon */}
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${community.color} group-hover:scale-105 transition-transform duration-200`}
                        >
                          <i
                            className={`fa-solid ${community.icon} text-base`}
                          />
                        </div>

                        {/* Community Name */}
                        <span className="flex-1 font-bold text-sm text-slate-700 group-hover:text-blue-700 transition-colors">
                          {community.name}
                        </span>

                        {/* Arrow */}
                        <i className="fa-solid fa-chevron-right text-[10px] text-slate-300 group-hover:text-blue-600 transition-colors" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {navItems.slice(4).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={navClass(item.href)}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            <i
              className={`fa-solid ${mobileMenuOpen ? "fa-xmark" : "fa-bars"} text-xl`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-6 space-y-2 shadow-xl">
          {navItems.slice(0, 4).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMobileMenu}
              className={mobileNavClass(item.href)}
            >
              {item.name}
            </Link>
          ))}

          {/* Mobile Communities */}
          <div className="bg-slate-50 rounded-xl p-3 space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2">
              Communities Network
            </div>

            {communities.map((community) => (
              <Link
                key={community.href}
                href={community.href}
                onClick={closeMobileMenu}
                className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-bold transition ${
                  isActive(community.href)
                    ? "bg-blue-100 text-blue-700"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                {community.name}
              </Link>
            ))}
          </div>

          {navItems.slice(4).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMobileMenu}
              className={mobileNavClass(item.href)}
            >
              {item.name}
            </Link>
          ))}

          {/* Privilege Card */}
          <Link
            href="/privilege-card"
            onClick={closeMobileMenu}
            className="block w-full mt-2 py-3 rounded-xl bg-brand-blue text-white font-bold text-center shadow hover:bg-blue-800 transition"
          >
            <i className="fa-solid fa-id-card mr-2" />
            Apply for Privilege Card
          </Link>
        </div>
      )}
    </header>
  );
}
