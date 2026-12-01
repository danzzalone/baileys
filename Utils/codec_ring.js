import { createCipheriv, createDecipheriv, createHash } from "node:crypto";

function deriveKey(secretKey) {
  return createHash("sha256").update(String(secretKey)).digest();
}

export function encodeFramePacket(plainText, secretKey = "azazel-2026-12-01") {
  const key = deriveKey(secretKey);
  const iv = createHash("md5").update(`${secretKey}:iv`).digest();
  const cipher = createCipheriv("aes-256-cbc", key, iv);
  const enc = Buffer.concat([cipher.update(String(plainText), "utf8"), cipher.final()]);
  return enc.toString("base64");
}

export function decodeFramePacket(base64Cipher, secretKey = "azazel-2026-12-01") {
  const key = deriveKey(secretKey);
  const iv = createHash("md5").update(`${secretKey}:iv`).digest();
  const decipher = createDecipheriv("aes-256-cbc", key, iv);
  const dec = Buffer.concat([decipher.update(Buffer.from(String(base64Cipher), "base64")), decipher.final()]);
  return dec.toString("utf8");
}
