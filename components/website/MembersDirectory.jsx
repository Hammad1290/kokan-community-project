"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/website/ScrollReveal";

const ROLE_FILTERS = [
  { key: "all", label: "All Team" },
  { key: "president", label: "President" },
  { key: "admin", label: "Core Admins" },
  { key: "member", label: "Working Members" },
];

// Single dynamic key-value store for ALL members on /members.
// Edit any entry's name, photo, role, department, or phone here.
const MEMBERS_DIRECTORY = {
  president: {
    id: "rizwan-saeed-bharday",
    initials: "RS",
    photo: "/members/rizwan-sayeed-edit.png",
    avatarClass: "bg-brand-dark",
    group: "president",
    badge: "President",
    name: "Rizwan Saeed Bharday",
    role: "President • Kokan Community Pakistan & Kokan Help Foundation (KHF)",
    department: "Executive Leadership • North Karachi",
    phone: "+966-534192406",
    bio: "Leading Kokan Community Pakistan (KCP), an initiative started by Kokan Help Foundation (KHF) to invite area-wise communities across Pakistan together and serve families starting with the Family Support Discount Card.",
  },
  admins: [
    {
      id: "Abdul-Majeed",
      initials: "SM",
      photo: "/members/abdul-majeed-png.png",
      avatarClass: "bg-brand-blue",
      group: "admin",
      badge: "Core Admin",
      title: "Kokan Help Foundation",
      name: "Abdul Majeed Palnak",
      role: "Card & Verification Admin",
      department: "Family Support Card Portal",
      phone: "0330-2262264",
    },
    {
      id: "Nadeem-Ahmed",
      name: "Nadeem Ahmed",
      initials: "TP",
      photo: "/members/nadeem-png-edit.jpg",
      avatarClass: "bg-amber-600",
      group: "admin",
      badge: "Core Admin",
      title: "Kokan Help Foundation",
      role: "Partner Outreach Coordinator",
      department: "Schools, Labs & Medical Stores",
      phone: "0333-3353554",
    },
    {
      id: "Shaikh-Muhammad-Adam",
      initials: "SA",
      photo: "/members/muhammad-adam-edit.png",
      avatarClass: "bg-emerald-700",
      group: "admin",
      badge: "Core Admin",
      name: "Shaikh Muhammad Adam",
      title: "Kokan Help Foundation",
      role: "Healthcare Partner Liaison",
      department: "Labs & Medical Store Outreach",
      phone: "",
    },
  ],
  workingMembers: [
    /* {
      id: "ashfaq-chougle",
      name: "Ashfaq Chougle",
      initials: "AC",
      photo: "/members/ashfaq.jpeg",
      avatarClass: "bg-blue-700",
      group: "member",
      badge: "Landhi Admin",

      role: "Landhi Community Administration",
      department: "Kokan Community Landhi",
      phone: "0300-2021248",
    },
    {
      id: "waseem-khot",
      name: "Waseem Khot",
      initials: "WK",
      photo: "",
      avatarClass: "bg-indigo-700",
      group: "member",
      badge: "Landhi Admin",
  avatarGradient: "from-brand-navy to-brand-blue",
      role: "Landhi Community Administration",
      department: "Kokan Community Landhi",
      phone: "0316-1061220",
    }, */
  
    {
      id: "Bilqees-Ayub",
      initials: "BA",
      photo: "",
      avatarClass: "bg-slate-700",
      avatarGradient: "from-brand-navy to-brand-blue",
      group: "member",
      badge: "Working Member",
      name: "Bilqees Ayoub Shirgaunkar",
      role: "Verification Coordinator",
      department: "Card Member Verification",
      phone: "0332-3486711",
    },
    {
      id: "Asia-Naz",
      initials: "AN",
      photo: "",
      avatarClass: "bg-teal-700",
      group: "member",
      avatarGradient: "from-brand-navy to-brand-blue",
      badge: "Working Member",
      name: "Asia Naz Chowglay",
      role: "Community Support Member",
      department: "Member Assistance Team",
      phone: "0334-242319",
    },
    {
      id: "Riffat-Chaphekar",
      initials: "RK",
      photo: "",
      avatarGradient: "from-brand-navy to-brand-blue",
      avatarClass: "bg-rose-700",
      group: "member",
      badge: "Working Member",
      name: "Riffat Chaphekar",
      role: "Family Outreach Representative",
      department: "Community Support Desk",
      phone: "0334-2677070",
    },
    {
      id: "Imran-Majeed",
      initials: "IM",
      photo: "",
      avatarClass: "bg-indigo-800",
      group: "member",
      avatarGradient: "from-brand-navy to-brand-blue",
      badge: "Working Member",
      name: "Imran Majeed Bharday",
      role: "Card Desk & Member Support",
      department: "Applicant Guidance & Follow-up",
      phone: "0332-3910447",
    },
    {
      id: "Asif-Khan",
      initials: "HM",
      photo: "",
      avatarGradient: "from-brand-navy to-brand-blue",
      avatarClass: "bg-emerald-800",
      group: "member",
      badge: "Working Member",
      name: "	Asif Khan",
      role: "Community Outreach Volunteer",
      department: "Partner & Community Onboarding",
      phone: "0333-355914",
    },
     {
      id: "Adam-Anwaray",
      initials: "HM",
      photo: "",
      avatarGradient: "from-brand-navy to-brand-blue",
      avatarClass: "bg-emerald-800",
      group: "member",
      badge: "Working Member",
      name: "Adam Anwaray",
      role: "Community Outreach Volunteer",
      department: "Partner & Community Onboarding",
      phone: "0312-9246125",
    },
     {
      id: "Amir",
      initials: "HM",
      photo: "",
      avatarGradient: "from-brand-navy to-brand-blue",
      avatarClass: "bg-emerald-800",
      group: "member",
      badge: "Working Member",
      name: "Amir",
      role: "Community Outreach Volunteer",
      department: "Partner & Community Onboarding",
      phone: "0333-2709042",
    },
     {
      id: "Naseer-sardar",
      initials: "HM",
      photo: "",
      avatarGradient: "from-brand-navy to-brand-blue",
      avatarClass: "bg-emerald-800",
      group: "member",
      badge: "Working Member",
      name: "Naseer Sardar",
      role: "Community Outreach Volunteer",
      department: "Partner & Community Onboarding",
      phone: "0334-7315772",
    },
      {
      id: "shakeel-barger",
      name: "Shakeel Bargeer",
      initials: "SB",
      photo: "/members/shakeel-barger.jpeg",
      avatarClass: "bg-amber-700",
      group: "member",
      badge: "Landhi Admin",

      role: "Landhi Community Administration",
      department: "Kokan Community Landhi",
      phone: "0343-3089373",
    },
  ],
};

function MemberAvatar({
  member,
  sizeClass = "w-16 h-16",
  textClass = "text-xl",
}) {
  if (member.photo) {
    return (
      <Image
        src={member.photo}
        alt={member.name}
        width={80}
        height={80}
        className={`${sizeClass} rounded-2xl object-cover object-top shadow-md mb-4`}
      />
    );
  }
  return (
    <div
      className={`${sizeClass} rounded-2xl ${member.avatarClass} text-white font-heading font-extrabold ${textClass} flex items-center justify-center shadow-md mb-4`}
    >
      {member.initials}
    </div>
  );
}

export default function MembersDirectory() {
  const [activeGroup, setActiveGroup] = useState("all");

  const showPresident = activeGroup === "all" || activeGroup === "president";
  const showAdmins = activeGroup === "all" || activeGroup === "admin";
  const showMembers = activeGroup === "all" || activeGroup === "member";

  const { president, admins, workingMembers } = MEMBERS_DIRECTORY;

  return (
    <section className="py-16 bg-slate-50" id="view-members">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="px-3.5 py-1.5 rounded-full bg-blue-100 text-brand-blue text-xs font-bold uppercase tracking-wider">
              Kokan Community Pakistan Team
            </span>
            <h1 className="font-heading text-4xl font-extrabold text-brand-dark mt-3">
              Leadership, Admins &amp; Members Directory
            </h1>
            <p className="text-slate-600 mt-2 max-w-2xl">
              Meet the people serving Kokan Community Pakistan (KCP) alongside
              Kokan Help Foundation (KHF) and Kokan Community Landhi.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {ROLE_FILTERS.map((filter) => {
              const isActive = activeGroup === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveGroup(filter.key)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                    isActive
                      ? "bg-brand-blue text-white"
                      : "bg-white border border-slate-200 text-slate-700 hover:border-brand-blue hover:text-brand-blue"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* President Section */}
        {showPresident && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <h2 className="font-heading text-xl font-extrabold text-brand-dark">
                President
              </h2>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-navy via-brand-blue to-brand-dark text-white shadow-2xl">
              {/* Background decorations */}
              <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full border border-white/10 pointer-events-none" />
              <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full border border-white/10 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

              {/* Top accent */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500" />

              <div className="relative flex flex-col md:flex-row items-center md:items-stretch gap-7 lg:gap-10 p-6 sm:p-8 lg:p-10">
                {/* President portrait */}
                <div className="relative shrink-0 flex justify-center">
                  <div className="absolute -inset-3 rounded-[2rem] bg-amber-300/20 blur-xl" />

                  {president.photo ? (
                    <Image
                      src={president.photo}
                      alt={president.name}
                      width={440}
                      height={440}
                      className="relative w-48 h-56 sm:w-52 sm:h-60 lg:w-56 lg:h-64 rounded-[1.75rem] object-cover object-top border-[5px] border-white/90 shadow-2xl"
                    />
                  ) : (
                    <div className="relative w-48 h-56 sm:w-52 sm:h-60 lg:w-56 lg:h-64 rounded-[1.75rem] bg-gradient-to-br from-amber-300 to-yellow-500 text-brand-dark font-heading font-extrabold text-6xl flex items-center justify-center border-[5px] border-white/90 shadow-2xl">
                      {president.initials}
                    </div>
                  )}
                </div>

                {/* President details */}
                <div className="flex-1 min-w-0 w-full text-center md:text-left space-y-1">
                  {/* Top row: Badges and Contact */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                    {/* Badges */}
                    <div className="flex flex-wrap justify-center md:justify-start items-center gap-2.5">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400 text-brand-dark text-[10px] sm:text-xs font-extrabold uppercase tracking-widest shadow-lg">
                        <i className="fa-solid fa-award" />
                        {president.badge}
                      </span>

                      <span className="px-3 py-2 rounded-full bg-white/10 border border-white/15 text-blue-100 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                        {president.department}
                      </span>
                    </div>

                    {/* Contact panel - Top Right */}
                    <a className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-md transition-all duration-300 group shrink-0 self-center sm:self-start">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform shrink-0">
                        <i className="fa-solid fa-phone text-sm" />
                      </div>

                      <div className="text-left">
                        <p className="text-[9px] uppercase tracking-widest text-blue-200 font-bold whitespace-nowrap">
                          Contact Number
                        </p>

                        <p className="text-xs sm:text-sm font-extrabold text-white mt-1 tabular-nums whitespace-nowrap">
                          {president.phone}
                        </p>
                      </div>

                      {/*   <i className="fa-solid fa-arrow-up-right-from-square text-[10px] text-blue-200 ml-1" /> */}
                    </a>
                  </div>

                  {/* Name */}
                  <div>
                    <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                      {president.name}
                    </h3>

                    <p className="text-amber-300 font-bold text-sm sm:text-base mt-2">
                      {president.role}
                    </p>
                  </div>

                  {/* Decorative divider */}
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <div className="w-12 h-1 rounded-full bg-amber-400" />
                    <div className="w-2 h-1 rounded-full bg-white/40" />
                    <div className="w-2 h-1 rounded-full bg-white/20" />
                  </div>

                  {/* Biography */}
                  <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-3xl">
                    {president.bio}
                  </p>
                </div>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-70" />
            </div>
          </div>
        )}

        {/* Core Admins Section */}
        {showAdmins && (
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-blue" />
              <h2 className="font-heading text-xl font-extrabold text-brand-dark">
                Core Admins &amp; Coordination Leads
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {admins.map((member, index) => (
                <ScrollReveal key={member.id} delay={index * 0.08} className="h-full">
                <div
                  className={`group bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-xl ${member.hoverBorderClass} transition-all duration-300 hover:-translate-y-1 h-full`}
                >
                  <div className="flex items-center gap-4">
                    <div className="relative shrink-0">
                      {member.photo ? (
                        <Image
                          src={member.photo}
                          alt={member.name}
                          width={80}
                          height={80}
                          className="w-16 h-16 rounded-2xl object-cover object-top shadow-md"
                        />
                      ) : (
                        <div
                          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.avatarGradient} flex items-center justify-center text-white text-xl font-extrabold shadow-md`}
                        >
                          {member.initials}
                        </div>
                      )}
                      <span
                        className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center"
                        title="Verified"
                      >
                        <i className="fa-solid fa-check text-[9px] text-white" />
                      </span>
                    </div>

                    <div className="min-w-0">
                      <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full mb-1.5">
                        {member.badge}
                      </span>
                      <h3 className="font-heading text-lg font-extrabold text-slate-900 truncate">
                        {member.name}
                      </h3>
                      <p className="text-sm text-black truncate">
                        {member.title}
                      </p>
                    </div>
                  </div>

                  <a
                    href={`tel:${member.phone.replace(/[^0-9+]/g, "")}`}
                    className={`mt-6 flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/70 ${member.hoverBgClass} transition-colors duration-200`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-white text-emerald-600 shadow-sm border border-slate-100 flex items-center justify-center shrink-0">
                        <i className="fa-solid fa-phone text-xs" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold leading-none mb-1">
                          Phone Number
                        </p>
                        <p className="text-sm font-bold text-slate-800 tabular-nums">
                          {member.phone}
                        </p>
                      </div>
                    </div>
                  </a>
                </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        )}

        {/* Working Members Section */}
        {showMembers && (
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              <h2 className="font-heading text-xl font-extrabold text-brand-dark">
                Participating Community Admins &amp; Working Members
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {workingMembers.map((member, index) => (
                <ScrollReveal key={member.id} delay={index * 0.08} className="h-full">
                <div
                  className={`group bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-xl ${member.hoverBorderClass} transition-all duration-300 hover:-translate-y-1 h-full`}
                >
                  <div className="flex items-center gap-4">
                    <div className="relative shrink-0">
                      {member.photo ? (
                        <Image
                          src={member.photo}
                          alt={member.name}
                          width={80}
                          height={80}
                          className="w-16 h-16 rounded-2xl object-cover object-top shadow-md"
                        />
                      ) : (
                        <div
                          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.avatarGradient} flex items-center justify-center text-white text-xl font-extrabold shadow-md`}
                        >
                          {member.initials}
                        </div>
                      )}
                      <span
                        className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center"
                        title="Verified"
                      >
                        <i className="fa-solid fa-check text-[9px] text-white" />
                      </span>
                    </div>

                    <div className="min-w-0">
                      <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full mb-1.5">
                        {member.badge}
                      </span>
                      <h3 className="font-heading text-lg font-extrabold text-slate-900 truncate">
                        {member.name}
                      </h3>
                      <p className="text-xs text-slate-500 truncate">
                        {member.title}
                      </p>
                    </div>
                  </div>

                  <a
                    href={`tel:${member.phone.replace(/[^0-9+]/g, "")}`}
                    className={`mt-6 flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/70 ${member.hoverBgClass} transition-colors duration-200`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-white text-emerald-600 shadow-sm border border-slate-100 flex items-center justify-center shrink-0">
                        <i className="fa-solid fa-phone text-xs" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold leading-none mb-1">
                          Phone Number
                        </p>
                        <p className="text-sm font-bold text-slate-800 tabular-nums">
                          {member.phone}
                        </p>
                      </div>
                    </div>
                  </a>
                </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
