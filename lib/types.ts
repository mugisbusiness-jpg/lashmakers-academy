export type Plan = "guest" | "essential" | "pro" | "elite";

export type Member = {
  id: string;
  name: string;
  email: string;
  plan: Plan;
  subscription_status: "active" | "trialing" | "past_due" | "canceled" | "none";
};

export type Course = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  cover_url: string | null;
  duration_minutes: number;
  required_plan: Plan;
  published: boolean;
  lessons?: Lesson[];
};

export type Lesson = {
  id: string;
  course_id: string;
  title: string;
  description: string;
  position: number;
  duration_minutes: number;
  video_url: string | null;
  preview: boolean;
};

export type LiveSession = {
  id: string;
  title: string;
  description: string;
  room_name: string;
  starts_at: string;
  duration_minutes: number;
  required_plan: Plan;
  status: "scheduled" | "live" | "ended";
  mode: "classroom" | "broadcast";
  instructor: string;
};

export type AccessCode = {
  id: string;
  code: string;
  label: string;
  active: boolean;
  member_id: string | null;
  plan: Plan;
  max_uses: number;
  uses_count: number;
  expires_at: string | null;
};
