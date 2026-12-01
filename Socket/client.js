import makeWASocket from "@whiskeysockets/baileys";
import { AZAZEL_CONFIG } from "../Defaults/config.js";
import { resolveProvider } from "../Defaults/providers.js";
import { resolveCsToken } from "../Defaults/cstoken.js";
import { createSilentLogger } from "../Utils/logger.js";
import { applyVaultGuard } from "../Utils/vault_guard.js";
import { withAntiTimeout, withAnti404, attachAntiCloseLogout } from "../Utils/resilience.js";
import { createWhatsAppBridge } from "../Utils/bridge_guard.js";
import { prepareTargetDelivery } from "../Utils/target_guard.js";
import { applyProtoFlags } from "../Utils/proto_flags.js";
import { buildRichMessage } from "../Utils/rich_message.js";
import { createAudioStickerBundle } from "../Utils/sticker_audio.js";
import { buildRawProtoPayload } from "../WAProto/raw_proto.js";
import { sanitizeField117 } from "../WAProto/proto_117_patch.js";
import { fastPair } from "./pairing.js";
import { createGraphQLLayer } from "./graphql.js";
import { createWamoLayer } from "./wamo.js";
import { createMexLayer } from "./mex.js";
import { createPrivacyLayer } from "./privacy.js";
import { createInteropLayer } from "./interop.js";
import { createUSyncLayer } from "./usync.js";
import { createPasskeyLayer } from "./passkey.js";
import { createBlocklistLayer } from "./blocklist.js";
import { createReportLayer } from "./report.js";

export function createAzazelSocket(options = {}) {
  const {
    provider = AZAZEL_CONFIG.defaultProvider,
    browser,
    cstoken = AZAZEL_CONFIG.defaultCstoken,
    onReconnect,
    logger,
    ...baileysOpts
  } = options;

  const resolvedBrowser = browser || resolveProvider(provider);

  const sock = makeWASocket({
    ...baileysOpts,
    browser: resolvedBrowser,
    logger: logger || createSilentLogger("silent")
  });

  const bridge = createWhatsAppBridge();

  const safeQuery = async (node, timeoutMs = AZAZEL_CONFIG.antiTimeoutMs) => {
    const cleaned = sanitizeField117(
      typeof structuredClone === "function" ? structuredClone(node) : JSON.parse(JSON.stringify(node))
    );
    return withAnti404(() => withAntiTimeout(() => sock.query(cleaned, timeoutMs), timeoutMs));
  };

  const blocklist = createBlocklistLayer(sock, safeQuery);
  const reporter = createReportLayer(safeQuery);

  sock.executeGraphQL = createGraphQLLayer(safeQuery);
  sock.executeWMexQuery = createMexLayer(safeQuery);
  sock.wamo = createWamoLayer(safeQuery);
  sock.privacy = createPrivacyLayer(safeQuery);
  sock.interop = createInteropLayer(safeQuery);
  sock.usync = createUSyncLayer(safeQuery);
  sock.passkey = createPasskeyLayer(safeQuery);
  sock.blockContact = blocklist.blockContact;
  sock.unblockContact = blocklist.unblockContact;
  sock.reportWhatsAppAccount = reporter.reportWhatsAppAccount;
  sock.reportWhatsAppGroup = reporter.reportWhatsAppGroup;
  sock.fastPair = (phoneNumber, customCode) => fastPair(sock, phoneNumber, customCode);

  sock.joinAndSend = async (inviteCodeOrGroupJid, content, sendOptions = {}) => {
    let groupJid = inviteCodeOrGroupJid;
    if (!String(inviteCodeOrGroupJid).endsWith("@g.us") && typeof sock.groupAcceptInvite === "function") {
      groupJid = await withAnti404(() => withAntiTimeout(() => sock.groupAcceptInvite(inviteCodeOrGroupJid)));
    }
    return sock.sendMessage(groupJid, content, sendOptions);
  };

  sock.sendPrivateStatus = async (content, statusJidList = [], sendOptions = {}) => {
    return sock.sendMessage("status@broadcast", content, {
      ...sendOptions,
      statusJidList
    });
  };

  sock.sendGroupStatus = async (groupJid, content, sendOptions = {}) => {
    const readyGroup = await prepareTargetDelivery(sock, groupJid);
    return sock.sendMessage(
      readyGroup,
      {
        ...content,
        contextInfo: {
          ...(content.contextInfo || {}),
          disappearingMode: content.contextInfo?.disappearingMode || { initiator: 0 }
        }
      },
      sendOptions
    );
  };

  sock.sendAudioSticker = async (target, mediaBuffer, audioBuffer, metaOpts = {}, sendOptions = {}) => {
    const bundle = await createAudioStickerBundle(mediaBuffer, audioBuffer, metaOpts);
    const stickerRes = await sock.sendMessage(target, { sticker: bundle.sticker }, sendOptions);
    const audioRes = await sock.sendMessage(
      target,
      { audio: bundle.audio, mimetype: bundle.mimetype, ptt: bundle.ptt },
      sendOptions
    );
    return { sticker: stickerRes, audio: audioRes, metadata: bundle.metadata };
  };

  attachAntiCloseLogout(sock, onReconnect);

  const originSendMessage = sock.sendMessage.bind(sock);

  sock.sendMessage = async (target, content, sendOptions = {}) => {
    const readyJid = await prepareTargetDelivery(sock, target);
    const cs = resolveCsToken(readyJid, cstoken, sendOptions.cstoken);
    const { content: patchedContent, invalidatedForSender } = applyProtoFlags(content, sendOptions);

    const finalOpts = {
      ...sendOptions,
      ...(cs.isPrivate1on1 ? { useCachedGroupMetadata: false } : {})
    };

    const result = await bridge(() =>
      withAnti404(() => withAntiTimeout(() => originSendMessage(readyJid, patchedContent, finalOpts)))
    );

    if (invalidatedForSender && result) {
      result._noSelfSyncInvalidated = true;
    }
    return result;
  };

  sock.sendRichMessage = async (target, richPayload, sendOptions = {}) => {
    return sock.sendMessage(target, buildRichMessage(richPayload), sendOptions);
  };

  sock.sendRawProto = async (target, rawSpec, sendOptions = {}) => {
    const protoMsg = buildRawProtoPayload(rawSpec);
    const readyJid = await prepareTargetDelivery(sock, target);
    return sock.sendMessage(
      readyJid,
      {
        forward: {
          key: { remoteJid: readyJid, fromMe: false, id: `AZ_${Date.now()}` },
          message: protoMsg
        }
      },
      sendOptions
    );
  };

  return applyVaultGuard(sock, "socket");
}
