export function normalizeJid(target) {
  if (!target) return target;
  const raw = typeof target === "string" ? target.trim() : String(target);
  if (raw.includes("@")) return raw;
  const digits = raw.replace(/[^0-9]/g, "");
  if (digits.length >= 10 && digits.length <= 16) {
    return `${digits}@s.whatsapp.net`;
  }
  return raw;
}

export async function prepareTargetDelivery(sock, target) {
  const jid = normalizeJid(target);
  if (!jid || typeof jid !== "string") return jid;

  if (jid.endsWith("@s.whatsapp.net") && typeof sock.onWhatsApp === "function") {
    try {
      const [res] = await sock.onWhatsApp(jid);
      if (res?.exists && res?.jid) return res.jid;
    } catch {}
  }

  if (jid.endsWith("@g.us") && typeof sock.groupMetadata === "function") {
    try {
      await sock.groupMetadata(jid);
    } catch {}
  }

  return jid;
}
