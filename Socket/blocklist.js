export function createBlocklistLayer(sock, queryFn) {
  return {
    blockContact: async (jid) => {
      if (typeof sock.updateBlockStatus === "function") {
        return sock.updateBlockStatus(jid, "block");
      }
      return queryFn({
        tag: "iq",
        attrs: { type: "set", xmlns: "blocklist" },
        content: [{ tag: "item", attrs: { action: "block", jid } }]
      });
    },
    unblockContact: async (jid) => {
      if (typeof sock.updateBlockStatus === "function") {
        return sock.updateBlockStatus(jid, "unblock");
      }
      return queryFn({
        tag: "iq",
        attrs: { type: "set", xmlns: "blocklist" },
        content: [{ tag: "item", attrs: { action: "unblock", jid } }]
      });
    }
  };
}
