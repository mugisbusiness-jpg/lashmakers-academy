export type FeatureSettings = {
  videoStore: boolean;
  liveClasses: boolean;
  studentLibrary: boolean;
  previews: boolean;
  testimonials: boolean;
  invitationCodes: boolean;
  memberships: boolean;
};

export type VideoCourse = {
  id: string;
  title: string;
  category: string;
  duration: string;
  price: number;
  accessDays: number;
  visible: boolean;
  level: string;
  description: string;
  lessons: number;
  accent: string;
};

export type LiveClass = {
  id: string;
  title: string;
  date: string;
  time: string;
  price: number;
  seats: number;
  description: string;
};

export type Purchase = {
  id: string;
  type: "video" | "live";
  title: string;
  price: number;
  purchasedAt: string;
  videoId?: string;
  liveId?: string;
  expiresAt?: string;
};
