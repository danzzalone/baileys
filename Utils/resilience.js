import { DisconnectReason } from "@whiskeysockets/baileys";
import { AZAZEL_CONFIG } from "../Defaults/config.js";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function withAntiTimeout(fnOrPromise, timeoutMs = AZAZEL_CONFIG.antiTimeoutMs) {
  const runner = typeof fnOrPromise === "function" ? fnOrPromise : () => fnOrPromise;
  let timer;
  try {
    return await Promise.race([
      Promise.resolve().then(runner),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`[AZAZEL Anti-Timeout] ${timeoutMs}ms`)), timeoutMs);
      })
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function withAnti404(fn, retries = AZAZEL_CONFIG.anti404Retries) {
  let attempts = 0;
  while (true) {
    try {
      return await fn();
    } catch (err) {
      const text = String(err?.message || err?.output?.statusCode || "");
      const is404 = text.includes("404") || text.toLowerCase().includes("not found");
      if (!is404 || attempts >= retries) {
        throw err;
      }
      attempts += 1;
      await sleep(250 * attempts);
    }
  }
}

export function attachAntiCloseLogout(sock, onReconnect) {
  if (!sock?.ev) return;

  sock.ev.on("connection.update", async (update = {}) => {
    if (update.connection !== "close") return;

    const statusCode =
      update.lastDisconnect?.error?.output?.statusCode ??
      update.lastDisconnect?.error?.data?.statusCode ??
      update.lastDisconnect?.error?.statusCode;

    const isLoggedOut = statusCode === DisconnectReason.loggedOut;
    const waitMs = isLoggedOut ? AZAZEL_CONFIG.antiLogoutDelayMs * 2 : AZAZEL_CONFIG.antiLogoutDelayMs;

    if (typeof onReconnect === "function") {
      await sleep(waitMs);
      onReconnect({ statusCode, isLoggedOut });
    }
  });
}
