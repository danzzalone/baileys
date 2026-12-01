export function resolveCsToken(jid = "", globalCsToken = true, optionCsToken = undefined) {
  const isPrivate1on1 = typeof jid === "string" && jid.endsWith("@s.whatsapp.net");
  if (!isPrivate1on1) {
    return { isPrivate1on1: false, cstokenEnabled: false };
  }
  const cstokenEnabled = optionCsToken !== undefined ? Boolean(optionCsToken) : Boolean(globalCsToken);
  return { isPrivate1on1: true, cstokenEnabled };
}
