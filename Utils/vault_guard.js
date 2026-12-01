import { createHash } from "node:crypto";

const _A = Buffer.from("QVpbWkVMX0JBSUxFWVNfMjAyNl8xMl8wMQ==", "base64").toString("utf8");
const _B = Buffer.from("RGFuenpOb3RBbG9uZV90Lm1lL2F6YXplbG5ld2VyYQ==", "base64").toString("utf8");

function makeGuardDigest(tag) {
  return createHash("sha256").update(`${_A}::${_B}::${tag}`).digest("hex").slice(0, 24);
}

export function applyVaultGuard(obj, tag = "module") {
  if (!obj || typeof obj !== "object") return obj;
  Object.defineProperty(obj, Symbol.for("azazel.guard"), {
    value: makeGuardDigest(tag),
    enumerable: false,
    configurable: false,
    writable: false
  });
  return obj;
}

export function verifyVaultGuard(obj, tag = "module") {
  if (!obj || typeof obj !== "object") return false;
  return obj[Symbol.for("azazel.guard")] === makeGuardDigest(tag);
}
