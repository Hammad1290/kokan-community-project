import { z } from "zod";
import { community, genders, bloodGroups } from "@/lib/dashboard/config";

const branchValues = community.branches.map((b) => b.value) as [
  string,
  ...string[],
];

const requiredText = z.string().trim().min(1, "Required").max(120);

const parseNotAMember = z.preprocess((val) => {
  if (typeof val === "boolean") return val;
  if (typeof val === "string") {
    const v = val.trim().toLowerCase();
    return v === "true" || v === "on" || v === "1";
  }
  return false;
}, z.boolean());

/**
 * Validation schema for public member applications and staff member create/edit forms.
 */
export const memberSchema = z.object({
  fullName: requiredText,
  surName: requiredText,
  age: z.coerce.number().int().min(1, "Age must be at least 1").max(120),
  branch: z.enum(branchValues, { message: "Select a valid branch" }),
  gender: z.enum(genders, { message: "Select a valid gender" }),
  email: z.string().trim().email("Enter a valid email").max(150),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{7,22}$/, "Enter a valid phone number"),
  bloodGroup: z.enum(bloodGroups, { message: "Select a valid blood group" }),
  address: z.string().trim().min(5, "Enter full residential address").max(500),
  NotAMember: parseNotAMember.optional().default(false),
});

/**
 * Validation schema for creating or editing branch admin accounts.
 */
export const staffSchema = memberSchema
  .omit({ bloodGroup: true, NotAMember: true })
  .extend({
    username: z
      .string()
      .trim()
      .regex(
        /^(kcp|khf)@[A-Za-z0-9_.-]{3,40}$/i,
        "Username must start with kcp@ (or existing khf@) followed by 3-40 valid characters",
      ),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(72)
      .optional(),
  });

/**
 * Validation schema for updating the logged-in staff member's own profile.
 */
export const profileSchema = memberSchema.omit({
  bloodGroup: true,
  NotAMember: true,
});

/**
 * Validation schema for resetting an admin account's password.
 */
export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(72),
    confirmPassword: z.string().min(8).max(72),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

/**
 * Validation schema for portal workflow & card configuration settings.
 */
export const settingsSchema = z.object({
  requireSuperadminApproval: z.boolean(),
  allowPublicApplications: z.boolean(),
  defaultCardValidityYears: z.coerce.number().int().min(1).max(10),
  cardNumberPrefix: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9]{2,8}$/, "Prefix must be 2-8 letters or digits"),
});
