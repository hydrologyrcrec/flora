export const ACCESS_COOKIE = "flora_access";
export const ACCESS_DURATION_SECONDS = 60 * 60 * 24;

const encoder = new TextEncoder();

async function signingKey(secret: string) {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

function signedMessage(expires: number) {
  return encoder.encode(`flora-access:${expires}`);
}

export async function createAccessCookie(secret: string): Promise<string> {
  const expires = Math.floor(Date.now() / 1000) + ACCESS_DURATION_SECONDS;
  const signature = await crypto.subtle.sign(
    "HMAC",
    await signingKey(secret),
    signedMessage(expires),
  );
  const hex = Array.from(new Uint8Array(signature), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");

  return `${expires}.${hex}`;
}

export async function verifyAccessCookie(value?: string): Promise<boolean> {
  const secret = process.env.APP_ACCESS_SECRET;
  if (!process.env.APP_ACCESS_PASSWORD || !secret || !value) return false;

  const match = /^(\d{10})\.([a-f0-9]{64})$/.exec(value);
  if (!match) return false;

  const expires = Number(match[1]);
  const now = Math.floor(Date.now() / 1000);
  if (expires <= now || expires > now + ACCESS_DURATION_SECONDS) return false;

  const signature = new Uint8Array(
    match[2].match(/.{2}/g)!.map((byte) => parseInt(byte, 16)),
  );

  return crypto.subtle.verify(
    "HMAC",
    await signingKey(secret),
    signature,
    signedMessage(expires),
  );
}
