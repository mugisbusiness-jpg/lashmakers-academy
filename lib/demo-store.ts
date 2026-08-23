import type { AccessCode, Course, LiveSession, Member } from "./types";

type DemoStore = {
  members: Member[];
  courses: Course[];
  liveSessions: LiveSession[];
  codes: AccessCode[];
};

const now = new Date();
const soon = new Date(now.getTime() + 1000 * 60 * 60 * 26);

const initial: DemoStore = {
  members: [
    {
      id: "member-demo",
      name: "Demo Student",
      email: "student@lashmakers.test",
      plan: "pro",
      subscription_status: "active",
    },
  ],
  courses: [
    {
      id: "course-retention",
      slug: "retention-masterclass",
      title: "Retention Masterclass",
      summary: "Build cleaner sets, stronger retention and a repeatable client workflow.",
      description:
        "A focused masterclass covering preparation, adhesive control, placement, troubleshooting, and aftercare.",
      cover_url: null,
      duration_minutes: 34,
      required_plan: "essential",
      published: true,
      lessons: [
        {
          id: "lesson-1",
          course_id: "course-retention",
          title: "Welcome & the retention framework",
          description: "Understand the four variables that affect retention.",
          position: 1,
          duration_minutes: 4,
          video_url: null,
          preview: true,
        },
        {
          id: "lesson-2",
          course_id: "course-retention",
          title: "Prep that protects retention",
          description: "A practical prep sequence that removes common failure points.",
          position: 2,
          duration_minutes: 7,
          video_url: null,
          preview: false,
        },
        {
          id: "lesson-3",
          course_id: "course-retention",
          title: "Adhesive control",
          description: "Humidity, temperature, pickup and placement.",
          position: 3,
          duration_minutes: 9,
          video_url: null,
          preview: false,
        },
        {
          id: "lesson-4",
          course_id: "course-retention",
          title: "Troubleshooting real sets",
          description: "Diagnose poor retention from the pattern, not guesswork.",
          position: 4,
          duration_minutes: 8,
          video_url: null,
          preview: false,
        },
        {
          id: "lesson-5",
          course_id: "course-retention",
          title: "Client aftercare & close",
          description: "Finish with a simple aftercare system.",
          position: 5,
          duration_minutes: 6,
          video_url: null,
          preview: false,
        }
      ],
    },
    {
      id: "course-mapping",
      slug: "mapping-mini-course",
      title: "Mapping Mini Course",
      summary: "A visual 22-minute class for faster, more intentional lash mapping.",
      description: "Learn three versatile maps and when to use each one.",
      cover_url: null,
      duration_minutes: 22,
      required_plan: "pro",
      published: true,
      lessons: [
        {
          id: "map-1",
          course_id: "course-mapping",
          title: "Map selection",
          description: "Choose a map from eye shape and desired effect.",
          position: 1,
          duration_minutes: 8,
          video_url: null,
          preview: false,
        },
        {
          id: "map-2",
          course_id: "course-mapping",
          title: "Three maps in practice",
          description: "Build three clean maps from scratch.",
          position: 2,
          duration_minutes: 14,
          video_url: null,
          preview: false,
        }
      ],
    },
  ],
  liveSessions: [
    {
      id: "live-demo",
      title: "Advanced Lash Mapping — Live Q&A",
      description: "A private interactive session for Pro and Elite members.",
      room_name: "advanced-lash-mapping",
      starts_at: soon.toISOString(),
      duration_minutes: 60,
      required_plan: "pro",
      status: "scheduled",
      mode: "classroom",
      instructor: "Ashley",
    },
  ],
  codes: [
    {
      id: "code-demo",
      code: "DEMO2026",
      label: "Demo access",
      active: true,
      member_id: "member-demo",
      plan: "pro",
      max_uses: 100,
      uses_count: 0,
      expires_at: null,
    },
  ],
};

declare global {
  var __academyDemoStore: DemoStore | undefined;
}

export const demoStore = global.__academyDemoStore ?? initial;
global.__academyDemoStore = demoStore;
