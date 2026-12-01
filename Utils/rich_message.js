export function buildRichMessage(payload = {}) {
  const title = payload.title ? `*${payload.title}*` : "";
  const body = payload.body || payload.text || "";
  const footer = payload.footer ? `_${payload.footer}_` : "";
  const text = [title, body, footer].filter(Boolean).join("\n\n");

  return {
    text,
    ...(payload.contextInfo ? { contextInfo: payload.contextInfo } : {}),
    ...(Array.isArray(payload.buttons) && payload.buttons.length ? { buttons: payload.buttons } : {})
  };
}
