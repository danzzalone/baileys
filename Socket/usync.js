// Nama file lowercase konsisten untuk mencegah ERR_MODULE_NOT_FOUND di Linux
const USYNC_PROTOCOLS = ["business", "picture", "status", "sidelist", "feature"];

export function createUSyncLayer(queryFn) {
  return {
    queryUSync: async (jids = [], protocols = USYNC_PROTOCOLS) => {
      const list = Array.isArray(jids) ? jids : [jids];
      const active = protocols.filter((p) => USYNC_PROTOCOLS.includes(p));
      const protoNodes = active.map((tag) => ({ tag, attrs: {} }));
      const userNodes = list.map((jid) => ({
        tag: "user",
        attrs: { jid },
        content: protoNodes
      }));

      return queryFn({
        tag: "iq",
        attrs: { type: "get", xmlns: "usync" },
        content: [
          {
            tag: "usync",
            attrs: { context: "interactive", mode: "query", sid: String(Date.now()) },
            content: [
              { tag: "query", attrs: {}, content: protoNodes },
              { tag: "list", attrs: {}, content: userNodes }
            ]
          }
        ]
      });
    }
  };
}
