export function buildForwardMessage(message, options = {}) {
  return {
    forward: message,
    contextInfo: {
      ...(message?.message?.extendedTextMessage?.contextInfo || {}),
      ...(options.contextInfo || {}),
      isForwarded: true,
      forwardingScore: options.forwardingScore ?? 1
    }
  };
}

export function buildMetaMentionMessage(text, mentions = [], metaToken = "@meta") {
  const finalText = String(text || "").includes(metaToken) ? String(text) : `${text || ""} ${metaToken}`.trim();
  return {
    text: finalText,
    mentions: Array.isArray(mentions) ? mentions : [mentions].filter(Boolean)
  };
}

export function buildLinkPreviewMessage({ text = "", url = "", title = "", description = "" } = {}) {
  const bodyText = url && !String(text).includes(url) ? `${text ? text + "\n" : ""}${url}` : text || url;
  return {
    text: bodyText,
    contextInfo: {
      externalAdReply: {
        title: title || url,
        body: description || "",
        sourceUrl: url,
        mediaType: 1
      }
    }
  };
}

export function buildMapsLocationMessage({ latitude, longitude, name = "", address = "", url = "" } = {}) {
  return {
    location: {
      degreesLatitude: Number(latitude),
      degreesLongitude: Number(longitude),
      name,
      address,
      ...(url ? { url } : {})
    }
  };
}
