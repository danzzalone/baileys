import { renderAzazelBanner } from "./Utils/banner.js";
import { createAzazelSocket } from "./Socket/client.js";

// Banner hanya tampil sekali di awal start tanpa menghalangi console murni script bot WA
renderAzazelBanner({ enabled: true, withChangelog: true });

export function makeWASocket(options = {}) {
  return createAzazelSocket(options);
}

export { createAzazelSocket };
export * from "./WAProto/index.js";
export * from "./Defaults/index.js";
export * from "./Utils/index.js";
export * from "./Socket/index.js";
