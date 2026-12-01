export function buildVCardMessage({ fullName, org = "", phone, waId }) {
  const cleanPhone = String(phone || "").replace(/[^0-9+]/g, "");
  const cleanWaId = String(waId || cleanPhone).replace(/[^0-9]/g, "");
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${fullName}`,
    org ? `ORG:${org};` : "",
    `TEL;type=CELL;type=VOICE;waid=${cleanWaId}:${cleanPhone}`,
    "END:VCARD"
  ]
    .filter(Boolean)
    .join("\n");

  return {
    contacts: {
      displayName: fullName,
      contacts: [{ vcard }]
    }
  };
}

export function buildInvisiblePayload(mode = "zwsp") {
  if (mode === "hangul") return { text: "\u3164\u200B\u200C\u200D" };
  return { text: "\u200B\u200C\u200D\uFEFF" };
}

export function buildUnicodeStyledText(input = "", style = "bold-italic") {
  const str = String(input);
  if (style !== "bold-italic") return str;
  return str.replace(/[A-Za-z]/g, (ch) => {
    const code = ch.charCodeAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(0x1d468 + (code - 65));
    return String.fromCodePoint(0x1d482 + (code - 97));
  });
}

export function buildColoredMessage({ text = "", colorTag = "RED", emojiAccent = "🔴" } = {}) {
  const formatted = `${emojiAccent} *[${String(colorTag).toUpperCase()}]* ${text} ${emojiAccent}`.trim();
  return {
    text: formatted,
    contextInfo: {
      externalAdReply: {
        title: `Color Mode: ${String(colorTag).toUpperCase()}`,
        body: text,
        mediaType: 1
      }
    }
  };
}

export function buildJsPopupWithBacksound({
  title = "AZAZEL PopUp",
  message = "",
  jsCode = "alert('AZAZEL');",
  backsoundUrl = "",
  backsoundBuffer = null
} = {}) {
  const popupText = [
    `⚡ *${title}*`,
    message,
    "```javascript",
    jsCode,
    "```",
    backsoundUrl ? `🎵 *Backsound:* ${backsoundUrl}` : ""
  ]
    .filter(Boolean)
    .join("\n");

  return {
    text: popupText,
    ...(backsoundBuffer
      ? {
          contextInfo: {
            externalAdReply: {
              title,
              body: message || "JS PopUp with Backsound",
              sourceUrl: backsoundUrl || "https://t.me/azazelnewera",
              mediaType: 1
            }
          }
        }
      : {})
  };
}
