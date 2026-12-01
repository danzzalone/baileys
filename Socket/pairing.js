import { AZAZEL_CONFIG } from "../Defaults/config.js";
import { withAntiTimeout } from "../Utils/resilience.js";

export async function fastPair(sock, phoneNumber, customPairingCode = undefined) {
  if (!sock || typeof sock.requestPairingCode !== "function") {
    throw new Error("[AZAZEL FastPairing] requestPairingCode is not available");
  }
  const cleanPhone = String(phoneNumber || "").replace(/[^0-9]/g, "");
  if (!cleanPhone) {
    throw new Error("[AZAZEL FastPairing] Invalid phone number");
  }

  const executePairing = () =>
    customPairingCode
      ? sock.requestPairingCode(cleanPhone, customPairingCode)
      : sock.requestPairingCode(cleanPhone);

  return withAntiTimeout(executePairing, AZAZEL_CONFIG.fastPairingTimeoutMs);
}
