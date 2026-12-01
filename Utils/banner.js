const RESET = "\x1b[0m";
const BOLD = "\x1b[1m";
const DIM = "\x1b[2m";
const RED_1 = "\x1b[38;2;255;58;70m";
const RED_2 = "\x1b[38;2;215;22;32m";
const RED_3 = "\x1b[38;2;140;10;18m";
const TEXT_FG = "\x1b[38;2;238;238;242m";
const SUB_FG = "\x1b[38;2;132;132;145m";

// Banner hanya menampilkan tulisan AZAZEL dan info update channel
const AZAZEL_LOGO = `
${RED_1}${BOLD}    █████╗ ███████╗ █████╗ ███████╗███████╗██╗     ${RESET}
${RED_2}${BOLD}   ██╔══██╗╚══███╔╝██╔══██╗╚══███╔╝██╔════╝██║     ${RESET}
${RED_2}${BOLD}   ███████║  ███╔╝ ███████║  ███╔╝ █████╗  ██║     ${RESET}
${RED_3}${BOLD}   ██╔══██║ ███╔╝  ██╔══██║ ███╔╝  ██╔══╝  ██║     ${RESET}
${RED_3}${BOLD}   ██║  ██║███████╗██║  ██║███████╗███████╗███████╗${RESET}
${DIM}${RED_3}   ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚══════╝╚══════╝╚══════╝${RESET}
${DIM}${SUB_FG}   Info Update Baileys : t.me/azazelnewera${RESET}
`;

const WHATS_NEW_CHANGELOG = [
  "Update WaProto.proto (Supp All msg)",
  "Fix pesan tidak terkirim di PV",
  "Add layer GraphQL & Wamo",
  "Add layer Privacy",
  "Add layer Interop",
  "Add Message Builder (vCard/kontak)",
  "Add USync Business, Picture, Text Status, Sidelist & Feature",
  "Add Sticker Pack & Sticker Metadata (butuh ffmpeg)",
  "Add dukungan Raw Proto Message",
  "Add useSqliteAuthState (Node 22.5+)",
  "Add Store save/load ke file",
  "Add cstoken untuk chat private 1:1 (matikan dengan { cstoken: false })",
  "Fix nama file USync (ERR_MODULE_NOT_FOUND di Linux)",
  "Fix penanganan error GraphQL",
  "Add transport MEX (executeWMexQuery)",
  "Add passkey (registrasi & pembayaran)",
  "Add blocklist (blockContact, unblockContact)",
  "Add sendRichMessage versi baru",
  "Add opsi isSecret & isProtected",
  "Fix field 117 protobuf",
  "Anti error 404",
  "Anti timeout",
  "Anti close/log out",
  "Anti ban dengan whatsapp bridge",
  "Fast pairing",
  "Fix kirim pesan ke target nomor tidak terkirim",
  "Fix berhasil join grub tetapi pesan tidak terkirim",
  "Support function invisible",
  "Support font/emoji aneh",
  "Support forward message",
  "Support kirim sticker wa dengan audio (new)",
  "Support multi pairing, multi sender",
  "Support tag meta",
  "Support link",
  "Support maps location",
  "Support tag status pribadi",
  "Support status grub",
  "Support all provider",
  "Support new audio sticker",
  "Support pop up message JavaScript dengan backsound",
  "Support pesan berwarna",
  "Support function report account whatsapp & grub whatsapp",
  "noSelfSync -> simpel nya pesan di invalid kan supaya sender tidak terkena efek bug."
];

export function renderAzazelBanner({ enabled = true, withChangelog = true } = {}) {
  const g = globalThis;
  if (!enabled || g.__AZAZEL_BANNER_ONCE__) return;
  g.__AZAZEL_BANNER_ONCE__ = true;

  process.stdout.write(AZAZEL_LOGO + "\n");

  if (withChangelog) {
    process.stdout.write(`${TEXT_FG}${BOLD}*What's New?*${RESET} ${DIM}${SUB_FG}(1 Desember 2026)${RESET}\n`);
    for (const line of WHATS_NEW_CHANGELOG) {
      process.stdout.write(`${SUB_FG}  • ${TEXT_FG}${line}${RESET}\n`);
    }
    process.stdout.write("\n");
  }
}
