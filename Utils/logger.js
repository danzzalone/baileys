import pino from "pino";

export function createSilentLogger(level = "silent") {
  return pino({
    level,
    enabled: level !== "silent"
  });
}
