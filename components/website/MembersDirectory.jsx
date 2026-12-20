"use client";

import { useState } from "react";

const ROLE_FILTERS = [
  { key: "all", label: "All Team" },
  { key: "owner", label: "Owner & Founder" },
  { key: "admin", label: "Core Admins" },
  { key: "member", label: "Working Members" },
];

const OWNER = {
  initials: "HK",
  avatarClass: "bg-brand-dark",
  group: "owner",
  badge: "Owner & Founder",
  name: "Muhammad Haris Kokani",
  role: "Founder & Chairman • Kokan Help Foundation & Kokan Community Pakistan",
  department: "Executive Leadership • North Karachi",
  phone: "0330-2262264",
  bio: "Founded Kokan Help Foundation in 2018 and launched Kokan Community Pakistan so families across every Kokani circle can access Privilege Discount Cards, ration support, healthcare, and education aid from one transparent platform.",
};

const ADMINS = [
  {
    initials: "SM",
    avatarClass: "bg-brand-blue",
    group: "admin",
    badge: "Core Admin",
    name: "Salman Ahmed Mukadam",
    role: "Senior Card & Verification Admin",
    department: "Privilege Card Portal & Approvals",
    phone: "0333-3559144",
  },
  {
    initials: "TP",
    avatarClass: "bg-amber-600",
    group: "admin",
    badge: "Core Admin",
    name: "Tariq Mahmood Parkar",
    role: "Ration & Family Relief Coordinator",
    department: "Monthly Ration & Food Security",
    phone: "0321-8200222",
  },
  {
    initials: "FD",
    avatarClass: "bg-emerald-700",
    group: "admin",
    badge: "Core Admin",
    name: "Dr. Farhan Ahmed Dalvi",
    role: "Hospital & Medical Aid Admin",
    department: "Partner Hospitals & Medical Relief",
    phone: "0300-8255712",
  },
  {
    initials: "SK",
    avatarClass: "bg-indigo-600",
    group: "admin",
    badge: "Core Admin",
    name: "Prof. Salma Tariq Mukadam",
    role: "Schools & Universities Desk Admin",
    department: "Fee Concessions & IT Institute",
    phone: "0321-8244910",
  },
];

const WORKING_MEMBERS = [
  {
    initials: "AK",
    avatarClass: "bg-slate-700",
    group: "member",
    badge: "Working Member",
    name: "Adnan Yusuf Kazi",
    role: "Field Verification Coordinator",
    department: "North Karachi & Central Zone",
    phone: "0312-2408811",
  },
  {
    initials: "ZK",
    avatarClass: "bg-teal-700",
    group: "member",
    badge: "Working Member",
    name: "Zubair Ibrahim Khatib",
    role: "Ration Packing & Logistics Member",
    department: "Food & Ration Distribution Team",
    phone: "0334-3190442",
  },
  {
    initials: "RK",
    avatarClass: "bg-rose-700",
    group: "member",
    badge: "Working Member",
    name: "Mrs. Ruqaiya Hassan Kazi",
    role: "Widow & Family Support Representative",
    department: "Confidential Household Outreach",
    phone: "0321-8290412",
  },
  {
    initials: "FN",
    avatarClass: "bg-blue-800",
    group: "member",
    badge: "Working Member",
    name: "Faizan Mustafa Naik",
    role: "Ambulance & Emergency Desk Volunteer",
    department: "24/7 Patient Transport Desk",
    phone: "0301-2774519",
  },
  {
    initials: "IS",
    avatarClass: "bg-amber-700",
    group: "member",
    badge: "Working Member",
    name: "Imran Saeed Sawant",
    role: "Youth & IT Institute Coordinator",
    department: "IT & English Training Wing",
    phone: "0345-2189903",
  },
  {
    initials: "HM",
    avatarClass: "bg-emerald-800",
    group: "member",
    badge: "Working Member",
    name: "Hamza Bilal Mapkar",
    role: "Community Outreach Volunteer",
    department: "Bahadurabad & PECHS Liaison",
    phone: "0315-8223014",
  },
  {
    initials: "NS",
    avatarClass: "bg-indigo-800",
    group: "member",
    badge: "Working Member",
    name: "Noman Rashid Shirgaonkar",
    role: "Card Desk & Member Support",
    department: "Applicant Guidance & Follow-up",
    phone: "0332-3910447",
  },
  {
    initials: "YA",
    avatarClass: "bg-cyan-800",
    group: "member",
    badge: "Working Member",
    name: "Yusuf Abdul Rehman",
    role: "Burial & Humanitarian Relief Volunteer",
    department: "Kafan & Dafan Assistance Team",
    phone: "0300-2948120",
  },
];

export default function MembersDirectory() {
  const [activeGroup, setActiveGroup] = useState("all");

  const showOwner = activeGroup === "all" || activeGroup === "owner";
  const showAdmins = activeGroup === "all" || activeGroup === "admin";
  const showMembers = activeGroup === "all" || activeGroup === "member";

  return (
    <section className="py-16 bg-slate-50" id="view-members">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="px-3.5 py-1.5 rounded-full bg-blue-100 text-brand-blue text-xs font-bold uppercase tracking-wider">
              Kokan Help Foundation Team
            </span>
            <h1 className="font-heading text-4xl font-extrabold text-brand-dark mt-3">
              Community Owner, Admins &amp; Working Members
            </h1>
            <p className="text-slate-600 mt-2 max-w-2xl">
              Full directory of leadership, core administrators, and field
              working members serving Kokan Community Pakistan under Kokan Help
              Foundation.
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

        {/* Owner Section */}
        {showOwner && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <h2 className="font-heading text-xl font-extrabold text-brand-dark">
                Community Owner &amp; Founder
              </h2>
            </div>

            <div className="bg-gradient-to-r from-brand-navy via-brand-blue to-brand-dark text-white rounded-3xl p-6 sm:p-8 shadow-card flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-amber-400 text-brand-dark font-heading font-extrabold text-2xl flex items-center justify-center shadow-lg shrink-0">
                {OWNER.initials}
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-amber-400 text-brand-dark text-[11px] font-extrabold uppercase tracking-wider">
                    {OWNER.badge}
                  </span>
                  <span className="text-xs text-blue-200 font-semibold">
                    {OWNER.department}
                  </span>
                </div>
                <h3 className="font-heading text-2xl font-extrabold text-white">
                  {OWNER.name}
                </h3>
                <p className="text-sm font-semibold text-blue-200">
                  {OWNER.role}
                </p>
                <p className="text-sm text-slate-200 leading-relaxed max-w-3xl">
                  {OWNER.bio}
                </p>
              </div>
              <div className="px-4 py-3 rounded-2xl bg-white/10 border border-white/15 text-xs shrink-0">
                <div className="text-blue-200 font-semibold">Direct Desk</div>
                <div className="text-white font-bold text-sm mt-0.5 flex items-center gap-2">
                  <i className="fa-solid fa-phone text-emerald-400" />
                  <span>{OWNER.phone}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Core Admins Section */}
        {showAdmins && (
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-blue" />
              <h2 className="font-heading text-xl font-extrabold text-brand-dark">
                Core Admins &amp; Department Heads
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ADMINS.map((member) => (
                <div
                  key={member.name}
                  className="bg-white rounded-3xl p-6 shadow-card border border-slate-100 hover:shadow-card-hover transition text-center flex flex-col items-center"
                >
                  <div
                    className={`w-16 h-16 rounded-2xl ${member.avatarClass} text-white font-heading font-extrabold text-xl flex items-center justify-center shadow-md mb-4`}
                  >
                    {member.initials}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-brand-blue text-[11px] font-bold mb-2">
                    {member.badge}
                  </span>
                  <h4 className="font-heading font-extrabold text-base text-brand-dark">
                    {member.name}
                  </h4>
                  <p className="text-xs font-semibold text-brand-royal mt-1">
                    {member.role}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {member.department}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 w-full text-xs text-slate-500 flex items-center justify-center gap-2">
                    <i className="fa-solid fa-phone text-emerald-600" />
                    <span>{member.phone}</span>
                  </div>
                </div>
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
                Working Members &amp; Field Volunteers
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WORKING_MEMBERS.map((member) => (
                <div
                  key={member.name}
                  className="bg-white rounded-3xl p-6 shadow-card border border-slate-100 hover:shadow-card-hover transition text-center flex flex-col items-center"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl ${member.avatarClass} text-white font-heading font-extrabold text-lg flex items-center justify-center shadow-md mb-4`}
                  >
                    {member.initials}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold mb-2">
                    {member.badge}
                  </span>
                  <h4 className="font-heading font-extrabold text-base text-brand-dark">
                    {member.name}
                  </h4>
                  <p className="text-xs font-semibold text-brand-royal mt-1">
                    {member.role}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {member.department}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 w-full text-xs text-slate-500 flex items-center justify-center gap-2">
                    <i className="fa-solid fa-phone text-emerald-600" />
                    <span>{member.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
