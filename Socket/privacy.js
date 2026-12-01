export function createPrivacyLayer(queryFn) {
  return {
    getPrivacySettings: () =>
      queryFn({
        tag: "iq",
        attrs: { type: "get", xmlns: "privacy" },
        content: [{ tag: "privacy", attrs: {} }]
      }),
    updatePrivacySetting: (name, value) =>
      queryFn({
        tag: "iq",
        attrs: { type: "set", xmlns: "privacy" },
        content: [{ tag: "category", attrs: { name, value } }]
      })
  };
}
