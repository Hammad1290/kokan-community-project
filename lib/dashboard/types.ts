/**
 * Shared TypeScript Types for KCP Community Portal
 * Each interface is documented with where and how it is used.
 */

/** Staff permission role returned on login and session bootstrap. */
export type StaffRole = "superadmin" | "admin";

/** Application lifecycle status used in Member Requests tab & workflow APIs. */
export type RequestStatus =
  | "pending"
  | "pending_superadmin"
  | "approved"
  | "rejected";

/** Shared person profile fields used in Requests, Issued Cards, Admins, and My Profile. */
export interface PersonProfile {
  fullName: string;
  surName: string;
  age: number | string;
  branch: string;
  gender: string;
  email: string;
  phone: string;
  bloodGroup?: string;
  address: string;
  notAMember?: boolean;
  photo: string;
  fileId: string;
}

/** Logged-in staff user object stored in Dashboard context & My Profile tab. */
export interface StaffUser {
  id: string;
  username: string;
  role: StaffRole;
  expires: string;
  profile: PersonProfile;
}

/** Member card application row displayed in the Member Requests tab. */
export interface MemberRequest {
  id: string;
  status: RequestStatus;
  version: number;
  submittedBy: string;
  adminReviewedBy: string | null;
  adminReviewedAt: string | null;
  superadminApprovedBy: string | null;
  superadminApprovedAt: string | null;
  rejectedBy: string | null;
  rejectedAt: string | null;
  rejectionReason: string;
  createdAt: string;
  cardNumber: string | null;
  cardExpiry: string | null;
  cardIssuedAt: string | null;
  cardRenewedAt: string | null;
  cardBlocked: boolean;
  profile: PersonProfile;
}

/** Issued membership card row displayed in the Issued Cards Registry tab & Card PDF modal. */
export interface IssuedCard {
  id: string;
  memberId: string;
  requestId: string | null;
  number: string;
  issuedAt: string;
  expiry: string;
  renewedAt: string | null;
  blocked: boolean;
  blockedAt: string | null;
  blockedBy: string | null;
  createdAt: string;
  adminReviewedBy: string | null;
  adminReviewedAt: string | null;
  superadminApprovedBy: string | null;
  superadminApprovedAt: string | null;
  profile: PersonProfile;
}

/** Branch admin account row displayed in the Manage Admins tab (superadmin only). */
export interface AdminAccount {
  id: string;
  username: string;
  enabled: boolean;
  createdAt: string;
  profile: PersonProfile;
}

/** Audit log entry displayed in the Activity Logs tab (superadmin only). */
export interface ActivityLog {
  id: number | string;
  actorUsername: string;
  actorName: string;
  action: string;
  targetId: string | null;
  targetLabel: string;
  reason: string;
  createdAt: string;
}

/** Portal configuration displayed and updated in the Settings tab (superadmin only). */
export interface PortalSettings {
  requireSuperadminApproval: boolean;
  allowPublicApplications: boolean;
  defaultCardValidityYears: number;
  cardNumberPrefix: string;
  updatedBy?: string | null;
}

/** Complete payload returned by GET /api/dashboard to populate all tabs in one request. */
export interface DashboardData {
  me: StaffUser;
  requests: MemberRequest[];
  cards: IssuedCard[];
  settings: PortalSettings;
  admins: AdminAccount[];
  activity: ActivityLog[];
}

/** Public verification result returned by POST /api/public/verify for certificate rendering. */
export interface VerifiedCardCertificate {
  number: string;
  issuedAt: string;
  expiry: string;
  fullName: string;
  surName: string;
  age: number;
  branch: string;
  gender: string;
  bloodGroup: string;
  notAMember?: boolean;
  photo: string;
  validUntil: number;
}
