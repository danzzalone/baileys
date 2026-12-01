import { Browsers } from "@whiskeysockets/baileys";

const PROVIDER_RESOLVERS = Object.freeze({
  chrome: () => Browsers.ubuntu("Chrome"),
  linux: () => Browsers.linux("Desktop"),
  macos: () => Browsers.macOS("Desktop"),
  ubuntu: () => Browsers.ubuntu("Firefox"),
  windows: () => Browsers.windows("Edge"),
  desktop: () => Browsers.desktop("Linux")
});

export function resolveProvider(provider = "Chrome") {
  if (Array.isArray(provider)) return provider;
  if (typeof provider === "object" && provider?.browser) {
    return [provider.browser, provider.platform || "Desktop", provider.version || "2026.12.01"];
  }
  const key = String(provider || "Chrome").trim().toLowerCase();
  if (PROVIDER_RESOLVERS[key]) return PROVIDER_RESOLVERS[key]();
  return [String(provider), "Desktop", "2026.12.01"];
}
