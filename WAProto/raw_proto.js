import { proto } from "@whiskeysockets/baileys";
import { sanitizeProtoObject117 } from "./proto_117_patch.js";

export function buildRawProtoPayload(rawSpec = {}) {
  const cloned = typeof structuredClone === "function" ? structuredClone(rawSpec) : JSON.parse(JSON.stringify(rawSpec));
  const sanitized = sanitizeProtoObject117(cloned);
  return proto.Message.fromObject(sanitized);
}
