export function createMexLayer(queryFn) {
  return async function executeWMexQuery(queryId, variables = {}) {
    try {
      return await queryFn({
        tag: "iq",
        attrs: { type: "get", xmlns: "w:mex" },
        content: [
          {
            tag: "query",
            attrs: { query_id: String(queryId) },
            content: Buffer.from(JSON.stringify({ variables }))
          }
        ]
      });
    } catch (err) {
      const wrapped = new Error(`[MEX Error] ${err?.message || String(err)}`);
      wrapped.code = err?.code || "MEX_FAILURE";
      wrapped.cause = err;
      throw wrapped;
    }
  };
}
