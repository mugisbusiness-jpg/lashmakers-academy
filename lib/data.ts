import { randomUUID } from "crypto";
import { demoMode, getDb } from "./db";
import { demoStore } from "./demo-store";
import type { AccessCode, Course, LiveSession, Member, Plan } from "./types";
import { randomAccessCode } from "./security";

const planRank: Record<Plan, number> = { guest: 0, essential: 1, pro: 2, elite: 3 };

export function planAllows(current: Plan, required: Plan) {
  return planRank[current] >= planRank[required];
}

export async function getMemberById(id: string): Promise<Member | null> {
  if (demoMode) return demoStore.members.find((m) => m.id === id) ?? null;
  const db = getDb()!;
  const { data, error } = await db.from("members").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data as Member | null;
}

export async function redeemCode(rawCode: string): Promise<{ code: AccessCode; member: Member } | null> {
  const normalized = rawCode.trim().toUpperCase();
  if (demoMode) {
    const code = demoStore.codes.find((c) => c.code === normalized);
    if (!code || !code.active) return null;
    if (code.expires_at && new Date(code.expires_at) < new Date()) return null;
    if (code.uses_count >= code.max_uses) return null;
    code.uses_count += 1;
    const member = demoStore.members.find((m) => m.id === code.member_id) ?? demoStore.members[0];
    return { code, member };
  }

  const db = getDb()!;
  const { data: code, error } = await db
    .from("access_codes")
    .select("*")
    .eq("code", normalized)
    .eq("active", true)
    .maybeSingle();
  if (error) throw error;
  if (!code) return null;
  if (code.expires_at && new Date(code.expires_at) < new Date()) return null;
  if (code.uses_count >= code.max_uses) return null;

  let member: Member | null = null;
  if (code.member_id) member = await getMemberById(code.member_id);

  if (!member) {
    const { data: newMember, error: memberError } = await db
      .from("members")
      .insert({
        name: code.label || "Academy Member",
        email: `code-${code.id}@placeholder.local`,
        plan: code.plan,
        subscription_status: "active",
      })
      .select("*")
      .single();
    if (memberError) throw memberError;
    member = newMember as Member;
    await db.from("access_codes").update({ member_id: member.id }).eq("id", code.id);
  }

  await db.from("access_codes").update({ uses_count: code.uses_count + 1 }).eq("id", code.id);
  return { code: code as AccessCode, member };
}

export async function getCourses(): Promise<Course[]> {
  if (demoMode) return demoStore.courses.filter((c) => c.published);
  const db = getDb()!;
  const { data, error } = await db
    .from("courses")
    .select("*, lessons(*)")
    .eq("published", true)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((c: any) => ({
    ...c,
    lessons: (c.lessons ?? []).sort((a: any, b: any) => a.position - b.position),
  }));
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  if (demoMode) return demoStore.courses.find((c) => c.slug === slug && c.published) ?? null;
  const db = getDb()!;
  const { data, error } = await db
    .from("courses")
    .select("*, lessons(*)")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return { ...data, lessons: (data.lessons ?? []).sort((a: any, b: any) => a.position - b.position) } as Course;
}

export async function getLiveSessions(): Promise<LiveSession[]> {
  if (demoMode) return [...demoStore.liveSessions].sort((a, b) => a.starts_at.localeCompare(b.starts_at));
  const db = getDb()!;
  const { data, error } = await db
    .from("live_sessions")
    .select("*")
    .gte("starts_at", new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString())
    .order("starts_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as LiveSession[];
}

export async function getLiveSessionById(id: string): Promise<LiveSession | null> {
  if (demoMode) return demoStore.liveSessions.find((s) => s.id === id) ?? null;
  const db = getDb()!;
  const { data, error } = await db.from("live_sessions").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data as LiveSession | null;
}

export async function listCodes(): Promise<AccessCode[]> {
  if (demoMode) return [...demoStore.codes];
  const db = getDb()!;
  const { data, error } = await db.from("access_codes").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as AccessCode[];
}

export async function createAccessCode(input: {
  label: string;
  plan: Plan;
  maxUses: number;
  expiresAt?: string | null;
}) {
  const code: AccessCode = {
    id: randomUUID(),
    code: randomAccessCode(),
    label: input.label,
    active: true,
    member_id: null,
    plan: input.plan,
    max_uses: input.maxUses,
    uses_count: 0,
    expires_at: input.expiresAt || null,
  };

  if (demoMode) {
    demoStore.codes.unshift(code);
    return code;
  }

  const db = getDb()!;
  const { data, error } = await db
    .from("access_codes")
    .insert({
      code: code.code,
      label: code.label,
      active: code.active,
      plan: code.plan,
      max_uses: code.max_uses,
      uses_count: 0,
      expires_at: code.expires_at,
    })
    .select("*")
    .single();
  if (error) throw error;
  return data as AccessCode;
}

export async function createCourse(input: {
  title: string;
  slug: string;
  summary: string;
  description: string;
  requiredPlan: Plan;
  durationMinutes: number;
}) {
  const course: Course = {
    id: randomUUID(),
    slug: input.slug,
    title: input.title,
    summary: input.summary,
    description: input.description,
    cover_url: null,
    duration_minutes: input.durationMinutes,
    required_plan: input.requiredPlan,
    published: true,
    lessons: [],
  };
  if (demoMode) {
    demoStore.courses.unshift(course);
    return course;
  }
  const db = getDb()!;
  const { data, error } = await db
    .from("courses")
    .insert({
      slug: input.slug,
      title: input.title,
      summary: input.summary,
      description: input.description,
      duration_minutes: input.durationMinutes,
      required_plan: input.requiredPlan,
      published: true,
    })
    .select("*")
    .single();
  if (error) throw error;
  return data as Course;
}

export async function createLiveSession(input: {
  title: string;
  description: string;
  startsAt: string;
  durationMinutes: number;
  requiredPlan: Plan;
  instructor: string;
  mode: "classroom" | "broadcast";
}) {
  const session: LiveSession = {
    id: randomUUID(),
    title: input.title,
    description: input.description,
    room_name: `class-${Date.now()}`,
    starts_at: new Date(input.startsAt).toISOString(),
    duration_minutes: input.durationMinutes,
    required_plan: input.requiredPlan,
    status: "scheduled",
    mode: input.mode,
    instructor: input.instructor,
  };
  if (demoMode) {
    demoStore.liveSessions.unshift(session);
    return session;
  }
  const db = getDb()!;
  const { data, error } = await db
    .from("live_sessions")
    .insert({
      title: session.title,
      description: session.description,
      room_name: session.room_name,
      starts_at: session.starts_at,
      duration_minutes: session.duration_minutes,
      required_plan: session.required_plan,
      status: session.status,
      mode: session.mode,
      instructor: session.instructor,
    })
    .select("*")
    .single();
  if (error) throw error;
  return data as LiveSession;
}

export async function recordProgress(memberId: string, lessonId: string, completed: boolean) {
  if (demoMode) return { ok: true };
  const db = getDb()!;
  const { error } = await db.from("lesson_progress").upsert(
    { member_id: memberId, lesson_id: lessonId, completed, updated_at: new Date().toISOString() },
    { onConflict: "member_id,lesson_id" }
  );
  if (error) throw error;
  return { ok: true };
}


export async function addLesson(input: {
  courseId: string;
  title: string;
  description: string;
  position: number;
  durationMinutes: number;
  videoUrl?: string | null;
  preview?: boolean;
}) {
  const lesson = {
    id: randomUUID(),
    course_id: input.courseId,
    title: input.title,
    description: input.description,
    position: input.position,
    duration_minutes: input.durationMinutes,
    video_url: input.videoUrl || null,
    preview: !!input.preview,
  };
  if (demoMode) {
    const course = demoStore.courses.find((c) => c.id === input.courseId);
    if (!course) throw new Error("Course not found.");
    course.lessons = [...(course.lessons ?? []), lesson].sort((a,b)=>a.position-b.position);
    return lesson;
  }
  const db = getDb()!;
  const { data, error } = await db.from("lessons").insert(lesson).select("*").single();
  if (error) throw error;
  return data;
}

export async function listMembers(): Promise<Member[]> {
  if (demoMode) return [...demoStore.members];
  const db = getDb()!;
  const { data, error } = await db.from("members").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Member[];
}

export async function createMember(input: { name: string; email: string; plan: Plan }) {
  if (demoMode) {
    const member: Member = {
      id: randomUUID(),
      name: input.name,
      email: input.email,
      plan: input.plan,
      subscription_status: input.plan === "guest" ? "none" : "active",
    };
    demoStore.members.unshift(member);
    return member;
  }
  const db = getDb()!;
  const { data, error } = await db.from("members").insert({
    name: input.name,
    email: input.email,
    plan: input.plan,
    subscription_status: input.plan === "guest" ? "none" : "active",
  }).select("*").single();
  if (error) throw error;
  return data as Member;
}

export async function updateMemberPlan(memberId: string, plan: Plan) {
  if (demoMode) {
    const member = demoStore.members.find((m) => m.id === memberId);
    if (!member) throw new Error("Member not found.");
    member.plan = plan;
    member.subscription_status = plan === "guest" ? "none" : "active";
    return member;
  }
  const db = getDb()!;
  const { data, error } = await db
    .from("members")
    .update({ plan, subscription_status: plan === "guest" ? "none" : "active" })
    .eq("id", memberId)
    .select("*")
    .single();
  if (error) throw error;
  return data as Member;
}
