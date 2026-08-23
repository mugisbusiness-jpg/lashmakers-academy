import crypto from "crypto";

function b64url(input: Buffer | string) {
  return Buffer.from(input).toString("base64url");
}

function secretFor(kind: "member" | "admin") {
  const env = kind === "member" ? process.env.SESSION_SECRET : process.env.ADMIN_SESSION_SECRET;
  if (env) return env;
  if (process.env.DEMO_MODE !== "false") return `demo-${kind}-secret-change-me`;
  throw new Error(`${kind === "member" ? "SESSION_SECRET" : "ADMIN_SESSION_SECRET"} is missing`);
}

export function signPayload(payload: object, kind: "member" | "admin", ttlSeconds: number) {
  const body = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encoded = b64url(JSON.stringify(body));
  const sig = crypto.createHmac("sha256", secretFor(kind)).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyPayload<T>(token: string | undefined, kind: "member" | "admin"): T | null {
  if (!token) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  const expected = crypto.createHmac("sha256", secretFor(kind)).update(encoded).digest("base64url");
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;

  try {
    const body = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    if (!body.exp || body.exp < Math.floor(Date.now() / 1000)) return null;
    return body as T;
  } catch {
    return null;
  }
}

export function randomAccessCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const chunk = () =>
    Array.from({ length: 4 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("");
  return `LM-${chunk()}-${chunk()}`;
}
