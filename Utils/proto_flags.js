import { sanitizeProtoObject117 } from "../WAProto/proto_117_patch.js";

export function applyProtoFlags(content = {}, options = {}) {
  const next = sanitizeProtoObject117({ ...content });

  if (options.isSecret) {
    next.messageSecret = next.messageSecret || new Uint8Array(32);
  }

  if (options.isProtected) {
    next.contextInfo = {
      ...(next.contextInfo || {}),
      disappearingMode: next.contextInfo?.disappearingMode || { initiator: 0 }
    };
  }

  // noSelfSync: pesan di-invalidasi pada sisi sender agar pengirim tidak terkena efek bug
  let invalidatedForSender = false;
  if (options.noSelfSync) {
    invalidatedForSender = true;
    next._noSelfSync = true;
    next.contextInfo = {
      ...(next.contextInfo || {}),
      forwardingScore: 0,
      isForwarded: false
    };
  }

  return { content: next, invalidatedForSender };
}
