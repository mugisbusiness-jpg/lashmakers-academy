import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { signPayload, verifyPayload } from "./security";
import { getMemberById } from "./data";
import { demoMode } from "./db";
import type { Plan } from "./types";

const MEMBER_COOKIE = "academy_access";
const ADMIN_COOKIE = "academy_admin";

export type MemberSession = { memberId: string; codeId: string; demoPlan?: Plan };
export type AdminSession = { admin: true };

export async function setMemberSession(memberId: string, codeId: string, demoPlan?: Plan) {
  const jar = await cookies();
  jar.set(MEMBER_COOKIE, signPayload({ memberId, codeId, ...(demoPlan ? { demoPlan } : {}) }, "member", 60 * 60 * 24 * 30), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearMemberSession() {
  const jar = await cookies();
  jar.delete(MEMBER_COOKIE);
}

export async function getMemberSession() {
  const jar = await cookies();
  return verifyPayload<MemberSession>(jar.get(MEMBER_COOKIE)?.value, "member");
}

export async function getCurrentMember() {
  const session = await getMemberSession();
  if (!session) return null;
  const member = await getMemberById(session.memberId);
  if (!member) return null;
  if (demoMode && session.demoPlan) {
    return { ...member, plan: session.demoPlan, subscription_status: session.demoPlan === "guest" ? "none" : "active" } as typeof member;
  }
  return member;
}

export async function requireMember() {
  const member = await getCurrentMember();
  if (!member) redirect("/");
  return member;
}

export async function setAdminSession() {
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, signPayload({ admin: true }, "admin", 60 * 60 * 12), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
}

export async function clearAdminSession() {
  const jar = await cookies();
  jar.delete(ADMIN_COOKIE);
}

export async function isAdmin() {
  const jar = await cookies();
  return !!verifyPayload<AdminSession>(jar.get(ADMIN_COOKIE)?.value, "admin");
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
