export function createWamoLayer(queryFn) {
  return {
    getWamoConfig: (namespace = "default") =>
      queryFn({
        tag: "iq",
        attrs: { type: "get", xmlns: "wamo" },
        content: [{ tag: "config", attrs: { namespace } }]
      })
  };
}
