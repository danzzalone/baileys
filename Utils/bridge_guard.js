import { AZAZEL_CONFIG } from "../Defaults/config.js";

export function createWhatsAppBridge({
  minGapMs = AZAZEL_CONFIG.bridgeMinGapMs,
  maxPerMin = AZAZEL_CONFIG.bridgeMaxPerMin
} = {}) {
  const sentTimestamps = [];
  let lastDispatch = 0;
  let queue = Promise.resolve();

  return async function bridgeDispatch(taskFn) {
    queue = queue.catch(() => {}).then(async () => {
      const now = Date.now();
      const diff = now - lastDispatch;
      if (diff < minGapMs) {
        await new Promise((r) => setTimeout(r, minGapMs - diff));
      }

      const cutoff = Date.now() - 60_000;
      while (sentTimestamps.length > 0 && sentTimestamps[0] < cutoff) {
        sentTimestamps.shift();
      }

      if (sentTimestamps.length >= maxPerMin) {
        const waitMs = Math.max(200, sentTimestamps[0] + 60_000 - Date.now() + 80);
        await new Promise((r) => setTimeout(r, waitMs));
      }

      sentTimestamps.push(Date.now());
      lastDispatch = Date.now();
      return taskFn();
    });

    return queue;
  };
}
