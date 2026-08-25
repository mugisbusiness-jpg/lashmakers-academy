import { defaultFeatures, defaultVideos, defaultLives } from "./demoData";

const KEYS = {
  features: "lm_features_v2",
  videos: "lm_videos_v2",
  lives: "lm_lives_v2",
  purchases: "lm_purchases_v2"
};

export function readJSON(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function getFeatures() {
  return readJSON(KEYS.features, defaultFeatures);
}
export function setFeatures(value) {
  writeJSON(KEYS.features, value);
}

export function getVideos() {
  return readJSON(KEYS.videos, defaultVideos);
}
export function setVideos(value) {
  writeJSON(KEYS.videos, value);
}

export function getLives() {
  return readJSON(KEYS.lives, defaultLives);
}
export function setLives(value) {
  writeJSON(KEYS.lives, value);
}

export function getPurchases() {
  return readJSON(KEYS.purchases, []);
}
export function setPurchases(value) {
  writeJSON(KEYS.purchases, value);
}

export function purchaseVideo(video) {
  const now = new Date();
  const expires = new Date(now.getTime() + video.accessDays * 24 * 60 * 60 * 1000);
  const existing = getPurchases().filter((p) => p.videoId !== video.id);
  const purchase = {
    id: `purchase-${Date.now()}`,
    type: "video",
    videoId: video.id,
    title: video.title,
    price: video.price,
    purchasedAt: now.toISOString(),
    expiresAt: expires.toISOString()
  };
  setPurchases([purchase, ...existing]);
  return purchase;
}

export function purchaseLive(live) {
  const existing = getPurchases();
  const purchase = {
    id: `purchase-${Date.now()}`,
    type: "live",
    liveId: live.id,
    title: live.title,
    price: live.price,
    purchasedAt: new Date().toISOString()
  };
  setPurchases([purchase, ...existing]);
  return purchase;
}

export function resetDemo() {
  setFeatures(defaultFeatures);
  setVideos(defaultVideos);
  setLives(defaultLives);
  setPurchases([]);
}
