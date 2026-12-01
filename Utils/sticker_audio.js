import { tmpdir } from "node:os";
import { join } from "node:path";
import { existsSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import ffmpeg from "fluent-ffmpeg";

export async function createStickerWithMetadata(
  inputBuffer,
  { packname = "AZAZEL", author = "t.me/azazelnewera", animated = false } = {}
) {
  const stamp = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const inPath = join(tmpdir(), `az_stk_in_${stamp}`);
  const outPath = join(tmpdir(), `az_stk_out_${stamp}.webp`);
  writeFileSync(inPath, inputBuffer);

  try {
    await new Promise((resolve, reject) => {
      const cmd = ffmpeg(inPath).outputOptions([
        "-vcodec", "libwebp",
        "-vf", "scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=0x00000000,fps=15",
        "-loop", "0",
        "-preset", "default",
        "-an",
        "-vsync", "0"
      ]);
      if (!animated) cmd.outputOptions(["-lossless", "1"]);
      cmd.save(outPath).on("end", resolve).on("error", reject);
    });

    return {
      sticker: readFileSync(outPath),
      metadata: { packname, author, animated }
    };
  } finally {
    for (const p of [inPath, outPath]) {
      if (existsSync(p)) {
        try { unlinkSync(p); } catch {}
      }
    }
  }
}

export async function createAudioStickerBundle(
  mediaBuffer,
  audioBuffer,
  { packname = "AZAZEL AudioSticker", author = "t.me/azazelnewera", animated = false, ptt = false } = {}
) {
  const stickerData = await createStickerWithMetadata(mediaBuffer, { packname, author, animated });
  const stamp = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const aIn = join(tmpdir(), `az_aud_in_${stamp}`);
  const aOut = join(tmpdir(), `az_aud_out_${stamp}.ogg`);
  writeFileSync(aIn, audioBuffer);

  try {
    await new Promise((resolve, reject) => {
      ffmpeg(aIn)
        .outputOptions(["-c:a", "libopus", "-b:a", "48k", "-vbr", "on"])
        .save(aOut)
        .on("end", resolve)
        .on("error", reject);
    });

    return {
      sticker: stickerData.sticker,
      audio: readFileSync(aOut),
      mimetype: "audio/ogg; codecs=opus",
      ptt,
      metadata: { packname, author, animated, ptt }
    };
  } finally {
    for (const p of [aIn, aOut]) {
      if (existsSync(p)) {
        try { unlinkSync(p); } catch {}
      }
    }
  }
}
