"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle,
  GraduationCap,
  Heart,
  Plus,
  ShieldCheck,
  Upload,
  UserRound,
} from "lucide-react";
import Select, { type StylesConfig } from "react-select";
import toast, { Toaster } from "react-hot-toast";
import { callApi } from "@/lib/dashboard/api";
import {
  bloodGroups,
  community,
  genders,
  getBranchLabel,
} from "@/lib/dashboard/config";

const COLORS = {
  primary: "#2563EB",
  primaryDark: "#1D4ED8",
  navy: "#0F172A",
  text: "#334155",
  muted: "#64748B",
  border: "#E2E8F0",
  lightBlue: "#EFF6FF",
  blueBorder: "#BFDBFE",
  white: "#FFFFFF",
  red: "#DC2626",
  amber: "#D97706",
};

const inputStyle = {
  width: "100%",
  padding: "11px 14px",
  border: `1px solid ${COLORS.border}`,
  borderRadius: "9px",
  backgroundColor: COLORS.white,
  color: COLORS.navy,
  fontSize: "14px",
  outlineColor: COLORS.primary,
  transition: "border-color 0.2s, box-shadow 0.2s",
} as const;

const labelStyle = {
  display: "block",
  fontSize: "13px",
  fontWeight: 700,
  color: COLORS.navy,
  marginBottom: "7px",
} as const;

type SelectOption = { value: string; label: string };

const websiteSelectStyles: StylesConfig<SelectOption, false> = {
  control: (base, state) => ({
    ...base,
    minHeight: "43px",
    borderRadius: "9px",
    borderColor: state.isFocused ? COLORS.primary : COLORS.border,
    boxShadow: state.isFocused
      ? `0 0 0 3px ${COLORS.blueBorder}`
      : "none",
    "&:hover": {
      borderColor: COLORS.primary,
    },
    backgroundColor: COLORS.white,
    cursor: "pointer",
  }),

  valueContainer: (base) => ({
    ...base,
    padding: "2px 12px",
  }),

  input: (base) => ({
    ...base,
    color: COLORS.navy,
  }),

  singleValue: (base) => ({
    ...base,
    color: COLORS.navy,
    fontSize: "14px",
  }),

  placeholder: (base) => ({
    ...base,
    color: COLORS.muted,
    fontSize: "14px",
  }),

  menu: (base) => ({
    ...base,
    zIndex: 50,
    borderRadius: "9px",
    overflow: "hidden",
    border: `1px solid ${COLORS.border}`,
    boxShadow: "0 10px 25px rgba(15,23,42,0.10)",
  }),

  option: (base, state) => ({
    ...base,
    fontSize: "14px",
    cursor: "pointer",
    color: state.isSelected ? COLORS.white : COLORS.navy,
    backgroundColor: state.isSelected
      ? COLORS.primary
      : state.isFocused
        ? COLORS.lightBlue
        : COLORS.white,
    "&:active": {
      backgroundColor: COLORS.blueBorder,
    },
  }),

  indicatorSeparator: () => ({
    display: "none",
  }),

  dropdownIndicator: (base) => ({
    ...base,
    color: COLORS.muted,
    "&:hover": {
      color: COLORS.primary,
    },
  }),
};

export default function PrivilegeCardForm() {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ id?: string } | null>(null);
  const [publicAllowed, setPublicAllowed] = useState(true);

  const [preview, setPreview] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [branch, setBranch] = useState("");
  const [gender, setGender] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");

  const submissionKeyRef = useRef("");
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!result) return;
    successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [result]);

  useEffect(() => {
    callApi<{ allowPublicApplications: boolean }>("public/settings")
      .then((res) => {
        if (res?.allowPublicApplications === false) {
          setPublicAllowed(false);
        }
      })
      .catch(() => {});
  }, []);

  const cardStyle = {
    backgroundColor: COLORS.white,
    border: `1px solid ${COLORS.border}`,
    borderRadius: "14px",
    boxShadow: "0 5px 20px rgba(15,23,42,0.045)",
  } as const;

  const featureStyle = {
    ...cardStyle,
    padding: "15px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  } as const;

  const iconBoxStyle = {
    width: "42px",
    height: "42px",
    borderRadius: "10px",
    backgroundColor: COLORS.lightBlue,
    color: COLORS.primary,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  } as const;

  const requiredMark = (
    <span style={{ color: COLORS.red }}>*</span>
  );

  return (
   <main
  style={{
    minHeight: "100vh",
    width: "100%",
    maxWidth: "100%",
    margin: "0 auto",
    /* padding: "40px 0", */
    paddingTop: "20px",
    paddingBottom: "20px",
    backgroundColor: "#F1F5F9",
    color: COLORS.navy,
  }}
>
<div
  style={{
    maxWidth: "900px",
    margin: "0 auto",
    padding: "40px 30px",
    backgroundColor: "#FFFFFF",
    minHeight: "100vh",
    boxSizing: "border-box",
    borderRadius: "10px"
  }}
>
      <Toaster position="top-right" toastOptions={{ duration: 4000 }} />

      {/* Page Heading */}
      <div className="text-center mb-9">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
          style={{
            backgroundColor: COLORS.lightBlue,
            border: `1px solid ${COLORS.blueBorder}`,
            color: COLORS.primaryDark,
            fontSize: "12px",
            fontWeight: 700,
          }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: COLORS.primary }}
          />
          Official Community Welfare Benefit Program
        </div>

        <h1
          className="text-2xl sm:text-3xl font-extrabold tracking-tight"
          style={{ color: COLORS.navy }}
        >
          Kokan Community Family Registration Form
        </h1>

        <p
          className="mt-3 text-sm max-w-xl mx-auto leading-relaxed"
          style={{ color: COLORS.text }}
        >
          One card supports the whole family — if any one member has the card,
          any family member can use it for discounts. Signed university partner:{" "}
          <strong style={{ color: COLORS.primaryDark }}>
            Al-Kawthar University
          </strong>
          . Schools, laboratories, and medical stores are coming soon.
        </p>
      </div>

      {/* Benefit Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        <div style={featureStyle}>
          <div style={iconBoxStyle}>
            <GraduationCap size={21} />
          </div>
          <div>
            <p
              className="text-sm font-bold"
              style={{ color: COLORS.navy }}
            >
              Al-Kawthar University
            </p>
            <p className="text-xs mt-1" style={{ color: COLORS.muted }}>
              Signed &amp; Active Partner
            </p>
          </div>
        </div>

        <div style={featureStyle}>
          <div style={iconBoxStyle}>
            <Plus size={21} />
          </div>
          <div>
            <p
              className="text-sm font-bold"
              style={{ color: COLORS.navy }}
            >
              Labs &amp; Medical Stores
            </p>
            <p className="text-xs mt-1" style={{ color: COLORS.muted }}>
              Partnerships In Progress
            </p>
          </div>
        </div>

        <div style={featureStyle}>
          <div style={iconBoxStyle}>
            <Heart size={21} />
          </div>
          <div>
            <p
              className="text-sm font-bold"
              style={{ color: COLORS.navy }}
            >
              Whole Family Coverage
            </p>
            <p className="text-xs mt-1" style={{ color: COLORS.muted }}>
              Schools &amp; More Coming Soon
            </p>
          </div>
        </div>
      </div>

      {/* Applications Paused */}
      {!publicAllowed ? (
        <div
          className="p-8 sm:p-10 text-center space-y-3"
          style={cardStyle}
        >
          <AlertTriangle
            size={38}
            className="mx-auto"
            style={{ color: COLORS.amber }}
          />

          <h2
            className="text-xl font-extrabold"
            style={{ color: COLORS.navy }}
          >
            Public Applications Currently Paused
          </h2>

          <p
            className="text-sm max-w-md mx-auto"
            style={{ color: COLORS.text }}
          >
            Online applications are temporarily paused by administration.
            Please contact your nearest community area office.
          </p>
        </div>
      ) : result ? (
        /* Successful Submission */
        <div
          ref={successRef}
          className="p-8 sm:p-10 text-center space-y-4 scroll-mt-24"
          style={cardStyle}
        >
          <div
            className="w-16 h-16 rounded-full mx-auto flex items-center justify-center"
            style={{
              backgroundColor: COLORS.lightBlue,
              color: COLORS.primary,
            }}
          >
            <CheckCircle size={34} />
          </div>

          <h2
            className="text-xl font-extrabold"
            style={{ color: COLORS.navy }}
          >
            Application Submitted Successfully
          </h2>

          <p
            className="text-sm max-w-md mx-auto"
            style={{ color: COLORS.text }}
          >
            Your application has been submitted and queued for review.
          </p>

          <p className="text-sm" style={{ color: COLORS.muted }}>
            Please close this window.
          </p>
        </div>
      ) : (
        /* Application Form */
        <form
          style={{
            ...cardStyle,
            overflow: "hidden",
          }}
          onSubmit={async (e) => {
            e.preventDefault();

            if (busy) return;

            if (!photoFile) {
              toast.error("Please upload your passport photograph");
              return;
            }

            if (!branch || !gender || !bloodGroup) {
              toast.error("Please select area, gender, and blood group");
              return;
            }

            const f = new FormData(e.currentTarget);

            f.set("branch", branch);
            f.set("gender", gender);
            f.set("bloodGroup", bloodGroup);
            f.set("photo", photoFile);

            submissionKeyRef.current ||= crypto.randomUUID();
            f.set("submissionKey", submissionKeyRef.current);

            setBusy(true);

            try {
              const res = await callApi<{ id: string }>(
                "public/apply",
                "POST",
                f
              );

              setResult(res);
              toast.success("Application submitted successfully");
            } catch (err) {
              toast.error(
                (err as Error)?.message || "Submission failed"
              );
            } finally {
              setBusy(false);
            }
          }}
        >
          {/* Form Header */}
          <div
            className="px-5 sm:px-7 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            style={{
              backgroundColor: "#F8FAFC",
              borderBottom: `1px solid ${COLORS.border}`,
            }}
          >
            <div>
              <h2
                className="text-base font-bold"
                style={{ color: COLORS.navy }}
              >
                Member Registration Details
              </h2>

              <p
                className="text-xs mt-1"
                style={{ color: COLORS.muted }}
              >
                All fields marked with{" "}
                {requiredMark} are required for identity verification.
              </p>
            </div>

            <span
              className="text-xs font-bold px-3 py-2 rounded-lg shrink-0"
              style={{
                color: COLORS.primaryDark,
                backgroundColor: COLORS.lightBlue,
                border: `1px solid ${COLORS.blueBorder}`,
              }}
            >
              Free Registration
            </span>
          </div>

          <div className="p-5 sm:p-8 space-y-7">
            {/* Photo Upload */}
            <div
              className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-4 rounded-xl"
              style={{
                backgroundColor: "#F8FAFC",
                border: `1px solid ${COLORS.border}`,
              }}
            >
              <div
                className="w-28 h-36 rounded-xl shrink-0 overflow-hidden flex items-center justify-center"
                style={{
                  border: `2px dashed ${COLORS.blueBorder}`,
                  backgroundColor: COLORS.white,
                }}
              >
                {preview ? (
                  <img
                    src={preview}
                    alt="Applicant Preview"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <UserRound
                    size={42}
                    style={{ color: "#94A3B8" }}
                  />
                )}
              </div>

              <div className="flex-1">
                <label style={labelStyle}>
                  Applicant Passport Photo {requiredMark}
                </label>

                <p
                  className="text-sm mt-1 mb-4"
                  style={{ color: COLORS.text }}
                >
                  Upload a clear front-facing photo (printed on your
                  Verification Certificate).
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <label
                    className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition"
                    style={{
                      backgroundColor: COLORS.white,
                      color: COLORS.primaryDark,
                      border: `1px solid ${COLORS.blueBorder}`,
                    }}
                  >
                    <Upload size={16} style={{ color: COLORS.primary }} />

                    {preview ? "Change Photo" : "Choose Photo"}

                    <input
                      type="file"
                      accept="image/jpeg,image/png"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;

                        if (file.size > 1048576) {
                          toast.error("Maximum file size is 1 MB");
                          e.target.value = "";
                          return;
                        }

                        setPhotoFile(file);

                        const reader = new FileReader();

                        reader.onload = () =>
                          setPreview(String(reader.result || ""));

                        reader.readAsDataURL(file);
                      }}
                    />
                  </label>

                  <span
                    className="text-xs"
                    style={{ color: COLORS.muted }}
                  >
                    JPG, PNG up to 1 MB
                  </span>
                </div>
              </div>
            </div>

            {/* Personal Information */}
            <div>
              <h3
                className="text-sm font-bold mb-4"
                style={{ color: COLORS.primaryDark }}
              >
                Personal Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label style={labelStyle}>
                    Full Name {requiredMark}
                  </label>
                  <input
                    name="fullName"
                    required
                    placeholder="Enter Full Name"
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>
                    Sur Name {requiredMark}
                  </label>
                  <input
                    name="surName"
                    required
                    placeholder="Enter Sur Name"
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>
                    Age {requiredMark}
                  </label>
                  <input
                    name="age"
                    type="number"
                    min={1}
                    max={120}
                    required
                    placeholder="Enter Age"
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>
                    Area {requiredMark}
                  </label>

                  <Select
                    instanceId="apply-branch"
                    classNamePrefix="website-select"
                    styles={websiteSelectStyles}
                    options={community.branches}
                    value={
                      branch
                        ? {
                            value: branch,
                            label: getBranchLabel(branch),
                          }
                        : null
                    }
                    onChange={(opt) => setBranch(opt?.value || "")}
                    placeholder="Select Area"
                  />
                </div>

                <div>
                  <label style={labelStyle}>
                    Gender {requiredMark}
                  </label>

                  <Select
                    instanceId="apply-gender"
                    classNamePrefix="website-select"
                    styles={websiteSelectStyles}
                    options={genders.map((g) => ({
                      value: g,
                      label: g,
                    }))}
                    value={
                      gender
                        ? { value: gender, label: gender }
                        : null
                    }
                    onChange={(opt) => setGender(opt?.value || "")}
                    placeholder="Select Gender"
                  />
                </div>

                <div>
                  <label style={labelStyle}>
                    Blood Group {requiredMark}
                  </label>

                  <Select
                    instanceId="apply-blood"
                    classNamePrefix="website-select"
                    styles={websiteSelectStyles}
                    options={bloodGroups.map((bg) => ({
                      value: bg,
                      label: bg,
                    }))}
                    value={
                      bloodGroup
                        ? { value: bloodGroup, label: bloodGroup }
                        : null
                    }
                    onChange={(opt) => setBloodGroup(opt?.value || "")}
                    placeholder="Select Blood Group"
                  />
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h3
                className="text-sm font-bold mb-4"
                style={{ color: COLORS.primaryDark }}
              >
                Contact Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label style={labelStyle}>
                    Email Address {requiredMark}
                  </label>

                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="e.g. member@email.com"
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>
                    Mobile / WhatsApp {requiredMark}
                  </label>

                  <input
                    name="phone"
                    type="tel"
                    required
                    placeholder="e.g. 0300-1234567"
                    style={inputStyle}
                  />
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <h3
                className="text-sm font-bold mb-4"
                style={{ color: COLORS.primaryDark }}
              >
                Residential Information
              </h3>

              <label style={labelStyle}>
                Complete Residential Address {requiredMark}
              </label>

              <textarea
                name="address"
                required
                placeholder="House/Flat No., Street, Sector/Block, City"
                className="w-full h-24 resize-none"
                style={{
                  ...inputStyle,
                  minHeight: "100px",
                }}
              />
            </div>

            {/* Honeypot */}
            <input
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="!hidden"
            />

            {/* Confirmation */}
            <label className="flex items-start gap-3 cursor-pointer select-none pt-1">
              <input
                type="checkbox"
                required
                className="mt-1 w-4 h-4 shrink-0"
                style={{ accentColor: COLORS.primary }}
              />

              <span
                className="text-sm leading-relaxed"
                style={{ color: COLORS.text }}
              >
                I confirm that the above details belong to a genuine
                community member. I understand this card is strictly
                non-transferable and subject to Admin &amp; Superadmin
                verification.
              </span>
            </label>
          </div>

          {/* Form Footer */}
          <div
            className="px-5 sm:px-7 py-5 flex flex-col sm:flex-row items-center justify-between gap-4"
            style={{
              backgroundColor: "#F8FAFC",
              borderTop: `1px solid ${COLORS.border}`,
            }}
          >
            <span
              className="text-xs flex items-center gap-2"
              style={{ color: COLORS.text }}
            >
              <ShieldCheck
                size={17}
                style={{ color: COLORS.primary }}
              />
              Encrypted &amp; verified by Community Welfare Board
            </span>

            <button
              type="submit"
              disabled={busy}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3 rounded-lg font-semibold text-sm transition disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.white,
                border: "none",
                boxShadow: "0 4px 12px rgba(37,99,235,0.20)",
                cursor: busy ? "not-allowed" : "pointer",
              }}
              onMouseEnter={(e) => {
                if (!busy) {
                  e.currentTarget.style.backgroundColor =
                    COLORS.primaryDark;
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = COLORS.primary;
              }}
            >
              <span>
                {busy ? "Submitting Application..." : "Submit Card Application"}
              </span>

              {!busy && <ArrowRight size={17} />}
            </button>
          </div>
        </form>
      )}
       </div>
    </main>
  );
}
