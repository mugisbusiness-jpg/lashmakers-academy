import { defaultFeatures, defaultLives, defaultVideos } from "./demoData";
import type { FeatureSettings, LiveClass, Purchase, VideoCourse } from "./types";

const KEYS = {
  features: "lm_features_v3",
  videos: "lm_videos_v3",
  lives: "lm_lives_v3",
  purchases: "lm_purchases_v3",
};

function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function getFeatures(): FeatureSettings {
  return readJSON(KEYS.features, defaultFeatures);
}

export function setFeatures(value: FeatureSettings) {
  writeJSON(KEYS.features, value);
}

export function getVideos(): VideoCourse[] {
  return readJSON(KEYS.videos, defaultVideos);
}

export function setVideos(value: VideoCourse[]) {
  writeJSON(KEYS.videos, value);
}

export function getLives(): LiveClass[] {
  return readJSON(KEYS.lives, defaultLives);
}

export function setLives(value: LiveClass[]) {
  writeJSON(KEYS.lives, value);
}

export function getPurchases(): Purchase[] {
  return readJSON<Purchase[]>(KEYS.purchases, []);
}

export function setPurchases(value: Purchase[]) {
  writeJSON(KEYS.purchases, value);
}

export function purchaseVideo(video: VideoCourse): Purchase {
  const now = new Date();
  const expires = new Date(
    now.getTime() + video.accessDays * 24 * 60 * 60 * 1000
  );

  const existing = getPurchases().filter(
    (purchase) => purchase.videoId !== video.id
  );

  const purchase: Purchase = {
    id: `purchase-${Date.now()}`,
    type: "video",
    videoId: video.id,
    title: video.title,
    price: video.price,
    purchasedAt: now.toISOString(),
    expiresAt: expires.toISOString(),
  };

  setPurchases([purchase, ...existing]);
  return purchase;
}

export function purchaseLive(live: LiveClass): Purchase {
  const purchase: Purchase = {
    id: `purchase-${Date.now()}`,
    type: "live",
    liveId: live.id,
    title: live.title,
    price: live.price,
    purchasedAt: new Date().toISOString(),
  };

  setPurchases([purchase, ...getPurchases()]);
  return purchase;
}

export function resetDemo() {
  setFeatures(defaultFeatures);
  setVideos(defaultVideos);
  setLives(defaultLives);
  setPurchases([]);
}
