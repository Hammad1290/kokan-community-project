/**
 * Static community branding, branch directory, and form dropdown options.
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
    { value: "KHI", label: "Karachi" },
    { value: "HYD", label: "Hyderabad" },
    { value: "ISB", label: "Islamabad" },
    { value: "LHR", label: "Lahore" },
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
