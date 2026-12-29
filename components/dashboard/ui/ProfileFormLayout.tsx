"use client";

import { useEffect, useRef, useState } from "react";
import { community, genders, bloodGroups, getBranchLabel } from "@/lib/dashboard/config";
import { UserRound, Upload, Eye, EyeOff, CalendarClock, AlertTriangle } from "lucide-react";
import Select from "react-select";
import toast from "react-hot-toast";
import { formatDateSafe, unifiedSelectStyles } from "./common";

const EMPTY_OBJ: Record<string, any> = {};

/**
 * Shared profile form layout used for Member Requests, Issued Card details,
 * Manage Admins create/edit, and Staff My Profile.
 */
export function ProfileFormLayout({
  formId,
  initial,
  mode = "member",
  readOnly = false,
  requirePhoto = false,
  showPassword = false,
  disableUsername = false,
  datesInfo,
  extraSection,
  onSave,
}: {
  formId: string;
  initial?: any;
  mode?: "member" | "admin" | "superadmin";
  readOnly?: boolean;
  requirePhoto?: boolean;
  showPassword?: boolean;
  disableUsername?: boolean;
  datesInfo?: { label: string; value?: string | null; isDate?: boolean }[];
  extraSection?: React.ReactNode;
  onSave?: (f: FormData) => Promise<void>;
}) {
  const safeInitial = initial || EMPTY_OBJ;
  const initSignature = JSON.stringify({
    formId,
    username: safeInitial?.username || "",
    fullName: safeInitial?.fullName || "",
    surName: safeInitial?.surName || "",
    branch: safeInitial?.branch || "",
    gender: safeInitial?.gender || "",
    bloodGroup: safeInitial?.bloodGroup || "",
    notAMember: Boolean(safeInitial?.notAMember),
    photo: safeInitial?.photo || "",
  });
  const lastSigRef = useRef("");

  const [preview, setPreview] = useState<string>(safeInitial?.photo || "");
  const [file, setFile] = useState<File | null>(null);
  const [showPass, setShowPass] = useState(false);
  const [fullNameVal, setFullNameVal] = useState<string>(
    safeInitial?.fullName || "",
  );
  const [surNameVal, setSurNameVal] = useState<string>(
    safeInitial?.surName || "",
  );
  const [usernameSuffix, setUsernameSuffix] = useState<string>(() =>
    String(safeInitial?.username || "").replace(/^kcp@/i, ""),
  );
  const [notAMember, setNotAMember] = useState<boolean>(
    Boolean(safeInitial?.notAMember),
  );
  const [choices, setChoices] = useState<{
    branch: string;
    gender: string;
    bloodGroup: string;
  }>({
    branch: safeInitial?.branch || "",
    gender: safeInitial?.gender || "",
    bloodGroup: safeInitial?.bloodGroup || "",
  });

  useEffect(() => {
    if (lastSigRef.current === initSignature) return;
    lastSigRef.current = initSignature;
    setPreview(safeInitial?.photo || "");
    setFile(null);
    setFullNameVal(safeInitial?.fullName || "");
    setSurNameVal(safeInitial?.surName || "");
    setUsernameSuffix(
      String(safeInitial?.username || "").replace(/^kcp@/i, ""),
    );
    setNotAMember(Boolean(safeInitial?.notAMember));
    setChoices({
      branch: safeInitial?.branch || "",
      gender: safeInitial?.gender || "",
      bloodGroup: safeInitial?.bloodGroup || "",
    });
  }, [initSignature, safeInitial]);

  const combinedNameLength = [fullNameVal.trim(), surNameVal.trim()]
    .filter(Boolean)
    .join(" ").length;
  const showNameLengthWarning = mode === "member" && combinedNameLength > 25;
  const showRequiredMark = mode === "member" && !readOnly;
  const reqMark = showRequiredMark ? (
    <span className="text-red-600 font-bold ml-0.5">*</span>
  ) : null;

  const branchOptions = community.branches.map((b) => ({
    value: b.value,
    label: b.label,
  }));
  const genderOptions = genders.map((g) => ({ value: g, label: g }));
  const bloodOptions = bloodGroups.map((bg) => ({ value: bg, label: bg }));

  return (
    <form
      key={initSignature}
      id={formId}
      onSubmit={async (e) => {
        e.preventDefault();
        if (readOnly || !onSave) return;
        const f = new FormData(e.currentTarget);
        if (
          !choices.branch ||
          !choices.gender ||
          (mode === "member" && !choices.bloodGroup)
        ) {
          toast.error("Please select all required dropdown options");
          return;
        }
        f.set("branch", choices.branch);
        f.set("gender", choices.gender);
        f.set("fullName", fullNameVal.trim());
        f.set("surName", surNameVal.trim());
        if (mode !== "member" && !disableUsername) {
          f.set("username", `kcp@${usernameSuffix.trim()}`);
        }
        if (mode === "member") {
          f.set("bloodGroup", choices.bloodGroup);
          f.set("NotAMember", notAMember ? "true" : "false");
        }
        if (file) {
          f.set("photo", file);
        }
        if ((requirePhoto || mode === "member") && !file && !preview) {
          toast.error("Please upload a photo");
          return;
        }
        try {
          await onSave(f);
        } catch {
          // Error toast is already displayed by runMutation; keep modal open without unhandledRejection
        }
      }}
      className="space-y-5"
    >
      <div className="flex flex-col md:flex-row gap-6 items-start">
        <div className="w-full md:w-[30%] shrink-0 space-y-3">
          <div className="w-full h-72 rounded-lg border border-slate-300 bg-white overflow-hidden flex items-center justify-center p-2.5 shadow-2xs">
            {preview ? (
              <img
                src={preview}
                alt="Uploaded profile"
                className="w-full h-full object-contain rounded-xl"
              />
            ) : (
              <div className="text-center text-black flex flex-col items-center gap-2">
                <UserRound size={52} />
                <span className="text-sm font-medium">No photo uploaded</span>
              </div>
            )}
          </div>

          {!readOnly && (
            <label className="w-full cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-black/25 bg-white hover:border-[#2563EB] hover:bg-[#EFF6FF] text-sm font-semibold text-black shadow-2xs transition">
              <Upload size={16} className="text-[#2563EB]" />
              <span>
                {preview ? "Replace Photo" : "Upload Photo"}
                {reqMark}
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png"
                className="hidden"
                onChange={(e) => {
                  const selected = e.target.files?.[0];
                  if (!selected) return;
                  if (selected.size > 1048576) {
                    toast.error("Photo must be under 1 MB");
                    e.target.value = "";
                    return;
                  }
                  setFile(selected);
                  const reader = new FileReader();
                  reader.onload = () => setPreview(String(reader.result || ""));
                  reader.readAsDataURL(selected);
                }}
              />
            </label>
          )}

          {datesInfo && datesInfo.length > 0 && (
            <div className="rounded-xl border border-gray-300 bg-slate-50 p-3.5 space-y-2 text-xs">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-black border-b border-gray-300 pb-1.5">
                <CalendarClock size={13} className="text-[#2563EB]" />
                <span>Record Timeline</span>
              </div>
              {datesInfo.map((d) => (
                <div key={d.label} className="flex justify-between gap-2">
                  <span className="text-black font-medium">{d.label}:</span>
                  <span className="font-bold text-black text-right tabular-nums">
                    {d.isDate === false
                      ? d.value || "—"
                      : formatDateSafe(d.value, true)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          className={`w-full md:w-[70%] grid grid-cols-1 sm:grid-cols-2 gap-4 ${
            readOnly ? "cursor-not-allowed" : ""
          }`}
        >
          {showNameLengthWarning && (
            <div
              role="alert"
              className="sm:col-span-2 flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-300 text-red-700 text-xs sm:text-sm font-semibold leading-snug"
            >
              <AlertTriangle size={16} className="shrink-0 mt-0.5 text-red-600" />
              <span>
                Important: Combined Full Name and Sur Name exceeds 25 characters
                ({combinedNameLength}/25), which can cause card name issue.
              </span>
            </div>
          )}

          <label className={`block ${readOnly ? "cursor-not-allowed" : ""}`}>
            <span className="label">
              Full Name{reqMark}
            </span>
            <input
              name="fullName"
              value={fullNameVal}
              onChange={(e) => setFullNameVal(e.target.value)}
              required={!readOnly}
              disabled={readOnly}
            />
          </label>

          <label className={`block ${readOnly ? "cursor-not-allowed" : ""}`}>
            <span className="label">
              Sur Name{reqMark}
            </span>
            <input
              name="surName"
              value={surNameVal}
              onChange={(e) => setSurNameVal(e.target.value)}
              required={!readOnly}
              disabled={readOnly}
            />
          </label>

          <label className={`block ${readOnly ? "cursor-not-allowed" : ""}`}>
            <span className="label">
              Age{reqMark}
            </span>
            <input
              name="age"
              type="number"
              min={1}
              max={120}
              defaultValue={safeInitial?.age ?? ""}
              required={!readOnly}
              disabled={readOnly}
            />
          </label>

          <div className={`block ${readOnly ? "cursor-not-allowed" : ""}`}>
            <span className="label">
              Area{reqMark}
            </span>
            <Select
              instanceId={`${formId}-branch`}
              classNamePrefix="rs"
              styles={unifiedSelectStyles}
              isDisabled={readOnly}
              options={branchOptions}
              value={
                choices.branch
                  ? {
                      value: choices.branch,
                      label: getBranchLabel(choices.branch),
                    }
                  : null
              }
              onChange={(opt) =>
                setChoices((o) => ({ ...o, branch: opt?.value || "" }))
              }
              placeholder="Select Area"
            />
          </div>

          <div className={`block ${readOnly ? "cursor-not-allowed" : ""}`}>
            <span className="label">
              Gender{reqMark}
            </span>
            <Select
              instanceId={`${formId}-gender`}
              classNamePrefix="rs"
              styles={unifiedSelectStyles}
              isDisabled={readOnly}
              options={genderOptions}
              value={
                choices.gender
                  ? { value: choices.gender, label: choices.gender }
                  : null
              }
              onChange={(opt) =>
                setChoices((o) => ({ ...o, gender: opt?.value || "" }))
              }
              placeholder="Select Gender"
            />
          </div>

          {mode === "member" ? (
            <div className={`block ${readOnly ? "cursor-not-allowed" : ""}`}>
              <span className="label">
                Blood Group{reqMark}
              </span>
              <Select
                instanceId={`${formId}-blood`}
                classNamePrefix="rs"
                styles={unifiedSelectStyles}
                isDisabled={readOnly}
                options={bloodOptions}
                value={
                  choices.bloodGroup
                    ? { value: choices.bloodGroup, label: choices.bloodGroup }
                    : null
                }
                onChange={(opt) =>
                  setChoices((o) => ({ ...o, bloodGroup: opt?.value || "" }))
                }
                placeholder="Select Blood Group"
              />
            </div>
          ) : (
            <label
              className={`block ${
                readOnly || disableUsername ? "cursor-not-allowed" : ""
              }`}
            >
              <span className="label">Username</span>
              {readOnly || disableUsername ? (
                <input
                  name="username"
                  value={safeInitial?.username || `kcp@${usernameSuffix}`}
                  required={false}
                  disabled
                />
              ) : (
                <div className="flex items-center w-full min-h-[46px] rounded-xl border border-[#D1D5DB] bg-white overflow-hidden transition focus-within:border-[#2563EB] focus-within:shadow-[0_0_0_3px_rgba(37,99,235,0.18)]">
                  <span
                    className="h-[46px] px-3 flex items-center text-[15px] font-bold text-black bg-slate-100 border-r border-[#D1D5DB] select-none shrink-0"
                    aria-hidden="true"
                  >
                    kcp@
                  </span>
                  <input
                    name="usernameSuffix"
                    value={usernameSuffix}
                    onChange={(e) =>
                      setUsernameSuffix(
                        e.target.value.replace(/^kcp@/i, ""),
                      )
                    }
                    placeholder="Username"
                    required
                    minLength={3}
                    maxLength={40}
                    pattern="[A-Za-z0-9_.-]{3,40}"
                    title="3-40 characters: letters, numbers, underscore, dot, or hyphen"
                    className="flex-1 min-w-0 !border-0 !rounded-none !shadow-none !bg-transparent focus:!shadow-none focus:!border-0"
                  />
                </div>
              )}
            </label>
          )}

          <label className={`block ${readOnly ? "cursor-not-allowed" : ""}`}>
            <span className="label">
              Email{reqMark}
            </span>
            <input
              name="email"
              type="email"
              defaultValue={safeInitial?.email || ""}
              required={!readOnly}
              disabled={readOnly}
            />
          </label>

          <label className={`block ${readOnly ? "cursor-not-allowed" : ""}`}>
            <span className="label">
              Phone{reqMark}
            </span>
            <input
              name="phone"
              defaultValue={safeInitial?.phone || ""}
              required={!readOnly}
              disabled={readOnly}
            />
          </label>

          {mode === "admin" && showPassword && !readOnly && (
            <div className="block sm:col-span-2">
              <span className="label">Password</span>
              <div className="relative">
                <input
                  name="password"
                  type={showPass ? "text" : "password"}
                  minLength={8}
                  required
                  placeholder="Minimum 8 characters"
                  className="!pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-black hover:text-[#2563EB]"
                  aria-label="Toggle password visibility"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          )}

          {mode === "member" && (
            <label
              className={`sm:col-span-2 flex items-center gap-2.5 select-none ${
                readOnly ? "cursor-not-allowed opacity-80" : "cursor-pointer"
              }`}
            >
              <input
                type="checkbox"
                name="NotAMember"
                checked={notAMember}
                disabled={readOnly}
                onChange={(e) => setNotAMember(e.target.checked)}
                className="w-4 h-4 accent-[#2563EB] shrink-0"
              />
              <span className="text-sm font-semibold text-black">
                Not a community member
              </span>
            </label>
          )}

          <label
            className={`block sm:col-span-2 ${
              readOnly ? "cursor-not-allowed" : ""
            }`}
          >
            <span className="label">
              Residential Address{reqMark}
            </span>
            <textarea
              name="address"
              defaultValue={safeInitial?.address || ""}
              required={!readOnly}
              disabled={readOnly}
              className="h-24 resize-none"
            />
          </label>
        </div>
      </div>

      {extraSection}
    </form>
  );
}
