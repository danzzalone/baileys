import { normalizeJid } from "../Utils/target_guard.js";

export function createReportLayer(queryFn) {
  return {
    reportWhatsAppAccount: async (targetJid, reason = "spam") => {
      const jid = normalizeJid(targetJid);
      return queryFn({
        tag: "iq",
        attrs: { type: "set", xmlns: "report" },
        content: [
          {
            tag: "report",
            attrs: { target: "account", jid, reason: String(reason) }
          }
        ]
      });
    },
    reportWhatsAppGroup: async (groupJid, reason = "abuse") => {
      const jid = normalizeJid(groupJid);
      return queryFn({
        tag: "iq",
        attrs: { type: "set", xmlns: "report" },
        content: [
          {
            tag: "report",
            attrs: { target: "group", jid, reason: String(reason) }
          }
        ]
      });
    }
  };
}
