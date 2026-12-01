export function createGraphQLLayer(queryFn) {
  return async function executeGraphQL(query, variables = {}, operationName = null) {
    try {
      return await queryFn({
        tag: "iq",
        attrs: { type: "get", xmlns: "w:graphql" },
        content: [
          {
            tag: "request",
            attrs: { ...(operationName ? { operation_name: operationName } : {}) },
            content: Buffer.from(JSON.stringify({ query, variables }))
          }
        ]
      });
    } catch (err) {
      const wrapped = new Error(`[GraphQL Error] ${err?.message || String(err)}`);
      wrapped.code = err?.code || "GRAPHQL_FAILURE";
      wrapped.cause = err;
      throw wrapped;
    }
  };
}
