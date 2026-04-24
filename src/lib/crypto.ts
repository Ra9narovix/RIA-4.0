import { createCipheriv, createDecipheriv, createHash, randomBytes } from "crypto";

const ALGO = "aes-256-gcm";

function getKey(): Buffer {
  const secret = process.env.DATA_ENCRYPTION_KEY;
  if (!secret) {
    throw new Error("DATA_ENCRYPTION_KEY is missing");
  }

  // Derive a stable 32-byte key from env string.
  return createHash("sha256").update(secret).digest();
}

export function encryptText(plainText?: string | null): string | null {
  if (!plainText) return null;

  const iv = randomBytes(12);
  const key = getKey();
  const cipher = createCipheriv(ALGO, key, iv);
  const encrypted = Buffer.concat([cipher.update(plainText, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();

  return `${iv.toString("hex")}:${tag.toString("hex")}:${encrypted.toString("hex")}`;
}

export function decryptText(cipherText?: string | null): string | null {
  if (!cipherText) return null;

  const [ivHex, tagHex, encryptedHex] = cipherText.split(":");
  if (!ivHex || !tagHex || !encryptedHex) return null;

  const key = getKey();
  const decipher = createDecipheriv(ALGO, key, Buffer.from(ivHex, "hex"));
  decipher.setAuthTag(Buffer.from(tagHex, "hex"));

  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(encryptedHex, "hex")),
    decipher.final(),
  ]);

  return decrypted.toString("utf8");
}
