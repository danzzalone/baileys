export function createInteropLayer(queryFn) {
  return {
    checkInteropUsers: (jids = []) =>
      queryFn({
        tag: "iq",
        attrs: { type: "get", xmlns: "interop" },
        content: jids.map((jid) => ({ tag: "user", attrs: { jid } }))
      })
  };
}
