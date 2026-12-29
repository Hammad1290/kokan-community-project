/**
 * Static community branding, area directory, and form dropdown options.
 */
export interface BranchOption {
  value: string;
  label: string;
}

export const community = {
  name: "Kokan Community Pakistan",
  shortName: "KCP",
  cardPrefix: "KCP",
  helpline: "021-111-222-900",
  officeReturnAddress:
    "If found, please return to Kokan Community Pakistan Head Office.",
  branches: [
    { value: "52", label: "North Karachi" },
    { value: "53", label: "Surjani" },
    { value: "54", label: "Landhi" },
    { value: "55", label: "Korangi" },
    { value: "56", label: "Keamari" },
    { value: "57", label: "Baldiya" },
    { value: "58", label: "Malir" },
    { value: "59", label: "Other Area" },
  ] as BranchOption[],
  logo: "/logo.png",
  headerImage: "/logo.png",
  signature: "/signature.svg",
};

export const genders = ["Male", "Female", "Other"] as const;

export const bloodGroups = [
  "A+",
  "A-",
  "B+",
  "B-",
  "O+",
  "O-",
  "AB+",
  "AB-",
] as const;

export function getBranchLabel(value?: string | null): string {
  if (!value) return "—";
  const found = community.branches.find(
    (b) => b.value.toLowerCase() === String(value).toLowerCase(),
  );
  return found?.label || String(value);
}
