// Utils/banner.js
const RESET = "\x1b[0m";
const BOLD = "\x1b[1m";
const DIM = "\x1b[2m";

// Palet Merah 3D (Highlight -> Midtone -> Deep Shadow)
const RED_HI = "\x1b[38;2;255;70;82m";
const RED_MID = "\x1b[38;2;220;24;34m";
const RED_SHD = "\x1b[38;2;125;8;15m";
const SUB_FG = "\x1b[38;2;135;135;148m";

const AZAZEL_3D_LOGO = `
${RED_HI}${BOLD}     █████╗ ${RED_SHD}╗${RED_HI}███████╗${RED_SHD}╗ ${RED_HI}█████╗ ${RED_SHD}╗${RED_HI}███████╗${RED_SHD}╗${RED_HI}███████╗${RED_SHD}╗${RED_HI}██╗     ${RED_SHD}╗${RESET}
${RED_HI}${BOLD}    ██╔══██╗${RED_SHD}║${RED_HI}╚══███╔╝${RED_SHD}║${RED_HI}██╔══██╗${RED_SHD}║${RED_HI}╚══███╔╝${RED_SHD}║${RED_HI}██╔════╝${RED_SHD}║${RED_HI}██║     ${RED_SHD}║${RESET}
${RED_MID}${BOLD}    ███████║${RED_SHD}║  ${RED_MID}███╔╝ ${RED_SHD}║${RED_MID}███████║${RED_SHD}║  ${RED_MID}███╔╝ ${RED_SHD}║${RED_MID}█████╗  ${RED_SHD}║${RED_MID}██║     ${RED_SHD}║${RESET}
${RED_MID}${BOLD}    ██╔══██║${RED_SHD}║ ${RED_MID}███╔╝  ${RED_SHD}║${RED_MID}██╔══██║${RED_SHD}║ ${RED_MID}███╔╝  ${RED_SHD}║${RED_MID}██╔══╝  ${RED_SHD}║${RED_MID}██║     ${RED_SHD}║${RESET}
${RED_MID}${BOLD}    ██║  ██║${RED_SHD}║${RED_MID}███████╗${RED_SHD}║${RED_MID}██║  ██║${RED_SHD}║${RED_MID}███████╗${RED_SHD}║${RED_MID}███████╗${RED_SHD}║${RED_MID}███████╗${RED_SHD}║${RESET}
${RED_SHD}${BOLD}    ╚═╝  ╚═╝╝╚══════╝╝╚═╝  ╚═╝╝╚══════╝╝╚══════╝╝╚══════╝╝${RESET}
${DIM}${SUB_FG}    Info Update Baileys : t.me/azazelnewera${RESET}
`;

export function renderAzazelBanner({ enabled = true } = {}) {
  const g = globalThis;
  if (!enabled || g.__AZAZEL_BANNER_ONCE__) return;
  g.__AZAZEL_BANNER_ONCE__ = true;

  process.stdout.write(AZAZEL_3D_LOGO + "\n");
}
