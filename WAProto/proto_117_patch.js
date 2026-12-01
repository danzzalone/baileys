export function sanitizeField117(node) {
  if (!node || typeof node !== "object") return node;

  if (node.attrs && Object.prototype.hasOwnProperty.call(node.attrs, "117")) {
    delete node.attrs["117"];
  }

  if (Array.isArray(node.content)) {
    node.content = node.content.filter(
      (child) => child?.tag !== "117" && !(child?.attrs && Object.prototype.hasOwnProperty.call(child.attrs, "117"))
    );
    for (const item of node.content) {
      sanitizeField117(item);
    }
  }

  return node;
}

export function sanitizeProtoObject117(obj, seen = new WeakSet()) {
  if (!obj || typeof obj !== "object") return obj;
  if (seen.has(obj)) return obj;
  seen.add(obj);

  if (Object.prototype.hasOwnProperty.call(obj, "117")) {
    delete obj["117"];
  }

  if (obj.messageContextInfo && Object.prototype.hasOwnProperty.call(obj.messageContextInfo, "117")) {
    delete obj.messageContextInfo["117"];
  }

  for (const key of Object.keys(obj)) {
    const val = obj[key];
    if (val && typeof val === "object") {
      sanitizeProtoObject117(val, seen);
    }
  }

  return obj;
}
