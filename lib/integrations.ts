import crypto from "crypto";
import { demoMode, getDb } from "./db";

type IntegrationName = "livekit" | "stripe" | "video";

const demoSecrets: Record<string, Record<string, string>> = {};

function encryptionKey() {
  const raw = process.env.APP_ENCRYPTION_KEY;
  if (!raw) {
    if (demoMode) return crypto.createHash("sha256").update("demo-encryption-key").digest();
    throw new Error("APP_ENCRYPTION_KEY is required");
  }
  if (/^[a-fA-F0-9]{64}$/.test(raw)) return Buffer.from(raw, "hex");
  return crypto.createHash("sha256").update(raw).digest();
}

function encrypt(value: string) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", encryptionKey(), iv);
  const ciphertext = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("base64url")}.${tag.toString("base64url")}.${ciphertext.toString("base64url")}`;
}

function decrypt(value: string) {
  const [ivRaw, tagRaw, cipherRaw] = value.split(".");
  const decipher = crypto.createDecipheriv(
    "aes-256-gcm",
    encryptionKey(),
    Buffer.from(ivRaw, "base64url")
  );
  decipher.setAuthTag(Buffer.from(tagRaw, "base64url"));
  return Buffer.concat([
    decipher.update(Buffer.from(cipherRaw, "base64url")),
    decipher.final(),
  ]).toString("utf8");
}

export async function saveIntegration(name: IntegrationName, values: Record<string, string>) {
  if (demoMode) {
    demoSecrets[name] = { ...(demoSecrets[name] || {}), ...values };
    return;
  }
  const db = getDb()!;
  for (const [key, value] of Object.entries(values)) {
    if (!value) continue;
    const { error } = await db.from("integration_secrets").upsert(
      { integration: name, key, encrypted_value: encrypt(value), updated_at: new Date().toISOString() },
      { onConflict: "integration,key" }
    );
    if (error) throw error;
  }
}

export async function getIntegration(name: IntegrationName) {
  if (demoMode) return demoSecrets[name] || {};
  const db = getDb()!;
  const { data, error } = await db.from("integration_secrets").select("key,encrypted_value").eq("integration", name);
  if (error) throw error;
  const out: Record<string, string> = {};
  for (const row of data ?? []) out[row.key] = decrypt(row.encrypted_value);
  return out;
}

export async function integrationStatus() {
  const live = await getIntegration("livekit");
  const stripe = await getIntegration("stripe");
  return {
    livekit: !!((process.env.LIVEKIT_URL || live.url) && (process.env.LIVEKIT_API_KEY || live.apiKey) && (process.env.LIVEKIT_API_SECRET || live.apiSecret)),
    stripe: !!(process.env.STRIPE_SECRET_KEY || stripe.secretKey),
  };
}

export async function liveKitCredentials() {
  const saved = await getIntegration("livekit");
  return {
    url: process.env.LIVEKIT_URL || saved.url || "",
    apiKey: process.env.LIVEKIT_API_KEY || saved.apiKey || "",
    apiSecret: process.env.LIVEKIT_API_SECRET || saved.apiSecret || "",
  };
}

export async function stripeSecret() {
  const saved = await getIntegration("stripe");
  return process.env.STRIPE_SECRET_KEY || saved.secretKey || "";
}
