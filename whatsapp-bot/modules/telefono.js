const fs = require("fs");
const path = require("path");
const { execFile } = require("child_process");
const { downloadMediaMessage } = require("@whiskeysockets/baileys");

const runCmd = (cmd, args = []) => {
  return new Promise((resolve, reject) => {
    execFile(cmd, args, { timeout: 25000 }, (err, stdout, stderr) => {
      if (err) {
        if (err.code === "ENOENT") {
          reject(new Error("Falta instalar `termux-api` (`pkg install termux-api` y la app **Termux:API**)."));
          return;
        }
        reject(new Error(stderr?.trim() || err.message));
        return;
      }
      resolve(stdout.trim());
    });
  });
};

const createTelefonoModule = ({ sender, getSock, tmpDir }) => {
  const ensureTmp = () => {
    if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });
  };

  const handleCommand = async (jid, text) => {
    const trimmed = text.trim();
    const lower = trimmed.toLowerCase();

    if (lower === "!bateria" || lower === "!batería") {
      try {
        const out = await runCmd("termux-battery-status");
        const info = JSON.parse(out);
        const estado =
          info.status === "CHARGING"
            ? "Cargando ⚡"
            : info.status === "FULL"
              ? "Completa ✅"
              : "Descargando 🔋";
        await sender.sendText(
          jid,
          `🔋 *Batería del teléfono:*\n• Nivel: *${info.percentage}%*\n• Estado: ${estado}\n• Temp: ${info.temperature ?? "?"}°C`
        );
      } catch (err) {
        await sender.sendText(jid, `❌ ${err.message}`);
      }
      return true;
    }

    if (lower === "!foto" || lower === "!foto frontal" || lower === "!foto trasera") {
      const camId = lower.includes("frontal") ? "1" : "0";
      ensureTmp();
      const photoPath = path.join(tmpDir, `foto-${Date.now()}.jpg`);
      await sender.sendText(jid, `📸 Sacando foto (${camId === "1" ? "frontal" : "trasera"})...`);
      try {
        await runCmd("termux-camera-photo", ["-c", camId, photoPath]);
        const sock = getSock();
        const imgBuf = fs.readFileSync(photoPath);
        await sock.sendMessage(jid, {
          image: imgBuf,
          caption: `📸 Foto tomada (${camId === "1" ? "cámara frontal" : "cámara trasera"})`,
        });
      } catch (err) {
        await sender.sendText(jid, `❌ No pude sacar la foto: ${err.message}`);
      } finally {
        try { if (fs.existsSync(photoPath)) fs.unlinkSync(photoPath); } catch {}
      }
      return true;
    }

    if (lower.startsWith("!decir ")) {
      const phrase = trimmed.slice(7).trim();
      if (!phrase) return true;
      try {
        await runCmd("termux-tts-speak", ["-l", "es", phrase]);
        await sender.sendText(jid, `🗣️ Dicho por el parlante: _"${phrase}"_`);
      } catch (err) {
        await sender.sendText(jid, `❌ ${err.message}`);
      }
      return true;
    }

    if (lower.startsWith("!volumen ")) {
      const level = Number(trimmed.split(/\s+/)[1]);
      if (!Number.isInteger(level) || level < 0 || level > 15) {
        await sender.sendText(jid, "❌ Usá un número del 0 al 15. Ej: `!volumen 12`");
        return true;
      }
      try {
        await runCmd("termux-volume", ["music", String(level)]);
        await sender.sendText(jid, `🔊 Volumen multimedia ajustado a *${level}/15*.`);
      } catch (err) {
        await sender.sendText(jid, `❌ ${err.message}`);
      }
      return true;
    }

    if (lower === "!parar" || lower === "!stop") {
      try {
        await runCmd("termux-media-player", ["stop"]);
        await sender.sendText(jid, "⏹️ Reproducción detenida.");
      } catch (err) {
        await sender.sendText(jid, `❌ ${err.message}`);
      }
      return true;
    }

    return false;
  };

  const handleAudioMessage = async (jid, msg, audioMsg) => {
    if (!audioMsg) return false;
    ensureTmp();
    const mime = (audioMsg.mimetype || "").toLowerCase();
    const ext = mime.includes("mp4") || mime.includes("m4a")
      ? ".m4a"
      : mime.includes("mpeg") || mime.includes("mp3")
        ? ".mp3"
        : ".ogg";
    const audioPath = path.join(tmpDir, `audio-${Date.now()}${ext}`);

    try {
      const sock = getSock();
      const buffer = await downloadMediaMessage(
        msg,
        "buffer",
        {},
        { logger: console, reuploadRequest: sock.updateMediaMessage }
      );
      fs.writeFileSync(audioPath, buffer);
      await runCmd("termux-media-player", ["play", audioPath]);
      await sender.sendText(jid, "🔊 Reproduciendo audio en el parlante del teléfono. (Usá `!parar` para detener).");
    } catch (err) {
      await sender.sendText(jid, `❌ No pude reproducir el audio: ${err.message}`);
    }
    return true;
  };

  return { handleCommand, handleAudioMessage };
};

module.exports = { createTelefonoModule };
