import type { FeatureSettings, LiveClass, VideoCourse } from "./types";

export const BRAND = {
  name: "Lashmaker Academy",
  courseName: "Classic Course",
  pantone: "Pantone 291 C",
  primary: "#9BCBEB",
  primaryDeep: "#68AEDA",
  ink: "#102436",
};

export const defaultFeatures: FeatureSettings = {
  videoStore: true,
  liveClasses: true,
  studentLibrary: true,
  previews: true,
  testimonials: true,
  invitationCodes: false,
  memberships: false,
};

export const defaultVideos: VideoCourse[] = [
  {
    id: "classic-01",
    title: "Classic Lash Fundamentals",
    category: "Classic Course",
    duration: "48 min",
    price: 59,
    accessDays: 5,
    visible: true,
    level: "Foundation",
    description:
      "Build a clean classic set from consultation through isolation, placement and finishing.",
    lessons: 8,
    accent: "Precision • Isolation • Placement",
  },
  {
    id: "classic-02",
    title: "Mapping for Better Retention",
    category: "Classic Course",
    duration: "36 min",
    price: 45,
    accessDays: 5,
    visible: true,
    level: "Intermediate",
    description:
      "A practical mapping lesson focused on symmetry, eye shape and a polished finished set.",
    lessons: 6,
    accent: "Mapping • Styling • Symmetry",
  },
  {
    id: "classic-03",
    title: "Adhesive Control & Retention",
    category: "Classic Course",
    duration: "42 min",
    price: 49,
    accessDays: 5,
    visible: true,
    level: "Intermediate",
    description:
      "Understand pickup, adhesive amount, attachment and environmental variables that affect wear.",
    lessons: 7,
    accent: "Adhesive • Attachment • Retention",
  },
];

export const defaultLives: LiveClass[] = [
  {
    id: "live-01",
    title: "Classic Course — Live Technique Lab",
    date: "September 12, 2026",
    time: "12:00 PM ET",
    price: 85,
    seats: 24,
    description:
      "A live, paid training session with demonstrations, corrections and Q&A.",
  },
];
