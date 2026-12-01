export function createPasskeyLayer(queryFn) {
  return {
    registerPasskey: (payload = {}) =>
      queryFn({
        tag: "iq",
        attrs: { type: "set", xmlns: "passkey" },
        content: [
          {
            tag: "register",
            attrs: { action: "register" },
            content: Buffer.from(JSON.stringify(payload))
          }
        ]
      }),
    payPasskey: (paymentPayload = {}) =>
      queryFn({
        tag: "iq",
        attrs: { type: "set", xmlns: "passkey" },
        content: [
          {
            tag: "payment",
            attrs: { action: "pay" },
            content: Buffer.from(JSON.stringify(paymentPayload))
          }
        ]
      })
  };
}
