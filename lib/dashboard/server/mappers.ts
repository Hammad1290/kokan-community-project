import { NextResponse } from "next/server";
import ImageKit from "imagekit";
import { z } from "zod";
import { ApiError } from "./supabase";
import { signPhotoUrl } from "./imagekit";
import type {
  ActivityLog,
  AdminAccount,
  IssuedCard,
  MemberRequest,
  PersonProfile,
} from "@/lib/dashboard/types";

type Row = Record<string, any>;

/**
 * Standard no-store JSON success response wrapper.
 */
export function jsonOk(data: unknown) {
  return NextResponse.json(
    { success: true, data },
    { headers: { "Cache-Control": "no-store" } },
  );
}

/**
 * Maps caught errors (`ApiError`, `ZodError`, or unexpected exceptions) to clean HTTP JSON responses.
 */
export function jsonError(err: unknown) {
  const status =
    err instanceof ApiError
      ? err.status
      : err instanceof z.ZodError
        ? 400
        : 500;

  if (status === 500) {
    console.error("API ERROR:", err);
  }

  const message =
    err instanceof ApiError
      ? err.message
      : err instanceof z.ZodError
        ? err.issues[0]?.message || "Invalid input"
        : "Unexpected server error";

  return NextResponse.json(
    { success: false, message },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export function formatPersonName(row: {
  full_name?: string | null;
  sur_name?: string | null;
  fullName?: string | null;
  surName?: string | null;
}): string {
  const first = row?.full_name ?? row?.fullName ?? "";
  const last = row?.sur_name ?? row?.surName ?? "";
  return `${first} ${last}`.trim();
}

export function mapPerson(
  row: Row | null | undefined,
  ik: ImageKit | null,
): PersonProfile {
  return {
    fullName: row?.full_name || "",
    surName: row?.sur_name || "",
    age: row?.age ?? "",
    branch: row?.branch || "",
    gender: row?.gender || "",
    email: row?.email || "",
    phone: row?.phone || "",
    bloodGroup: row?.blood_group || "",
    address: row?.address || "",
    notAMember: Boolean(row?.not_a_member),
    photo: signPhotoUrl(ik, row?.photo),
    fileId: row?.file_id || "",
  };
}

export function mapRequest(
  row: Row,
  cardInfo: Row | undefined,
  ik: ImageKit | null,
): MemberRequest {
  return {
    id: row.id,
    status: row.status,
    version: row.version,
    submittedBy: row.submitted_by || "Public Form",
    adminReviewedBy: row.admin_reviewed_by || null,
    adminReviewedAt: row.admin_reviewed_at || null,
    superadminApprovedBy: row.superadmin_approved_by || null,
    superadminApprovedAt: row.superadmin_approved_at || null,
    rejectedBy: row.rejected_by || null,
    rejectedAt: row.rejected_at || null,
    rejectionReason: row.rejection_reason || "",
    createdAt: row.created_at,
    cardNumber: cardInfo?.number || null,
    cardExpiry: cardInfo?.expiry || null,
    cardIssuedAt: cardInfo?.issued_at || null,
    cardRenewedAt: cardInfo?.renewed_at || null,
    cardBlocked: Boolean(cardInfo?.blocked),
    profile: mapPerson(row, ik),
  };
}

export function mapCard(
  row: Row,
  member: Row,
  requestRow: Row | undefined,
  ik: ImageKit | null,
): IssuedCard {
  return {
    id: row.id,
    memberId: row.member_id,
    requestId: member.request_id || null,
    number: row.number,
    issuedAt: row.issued_at,
    expiry: row.expiry,
    renewedAt: row.renewed_at || null,
    blocked: Boolean(row.blocked),
    blockedAt: row.blocked_at || null,
    blockedBy: row.blocked_by || null,
    createdAt: requestRow?.created_at || member.created_at || row.issued_at,
    adminReviewedBy: requestRow?.admin_reviewed_by || null,
    adminReviewedAt: requestRow?.admin_reviewed_at || null,
    superadminApprovedBy: requestRow?.superadmin_approved_by || null,
    superadminApprovedAt: requestRow?.superadmin_approved_at || null,
    profile: mapPerson(member, ik),
  };
}

export function mapAdmin(row: Row, ik: ImageKit | null): AdminAccount {
  return {
    id: row.id,
    username: row.username,
    enabled: Boolean(row.enabled),
    createdAt: row.created_at,
    profile: mapPerson(row, ik),
  };
}

export function mapActivity(row: Row): ActivityLog {
  return {
    id: row.id,
    actorUsername: row.actor_username,
    actorName: row.actor_name,
    action: row.action,
    targetId: row.target_id,
    targetLabel: row.target_label || "",
    reason: row.reason || "",
    createdAt: row.created_at,
  };
}
