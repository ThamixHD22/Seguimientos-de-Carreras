const fs = require("fs");
const { extractMessageText } = require("./helpers");

// Códigos alfanuméricos de 14 a 20 caracteres con mayúsculas, minúsculas y números
const CODE_REGEX = /\b(?=[A-Za-z0-9]*\d)(?=[A-Za-z0-9]*[A-Z])(?=[A-Za-z0-9]*[a-z])[A-Za-z0-9]{14,20}\b/g;

const createCodigosModule = ({ sender, statePath }) => {
  const recentCodes = new Map(); // code -> timestamp
  let lastCode = null;

  const loadState = () => {
    if (fs.existsSync(statePath)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(statePath, "utf8"));
        return {
          targets: Array.isArray(parsed.targets) ? parsed.targets : [],
        };
      } catch {
        // Fallback
      }
    }
    return { targets: [] };
  };

  const saveState = (st) => {
    fs.writeFileSync(statePath, JSON.stringify(st, null, 2), "utf8");
  };

  const cleanupRecent = () => {
    const cutoff = Date.now() - 10 * 60 * 1000;
    for (const [code, ts] of recentCodes.entries()) {
      if (ts < cutoff) recentCodes.delete(code);
    }
  };

  const handleIncomingCode = async (msg) => {
    if (!msg?.key) return;
    const remote = msg.key.remoteJid || "";
    if (!remote || remote === "status@broadcast") return;

    // Solo escucha grupos (@g.us) y canales (@newsletter)
    if (!remote.endsWith("@g.us") && !remote.endsWith("@newsletter")) return;

    // Evitar bucles solo con mensajes enviados por el propio bot
    if (sender.isBotSent && sender.isBotSent(msg.key.id)) return;

    const text = extractMessageText(msg);
    if (!text) return;

    const matches = text.match(CODE_REGEX);
    if (!matches || !matches.length) return;

    cleanupRecent();
    const state = loadState();

    for (const code of matches) {
      if (recentCodes.has(code)) continue;
      recentCodes.set(code, Date.now());
      lastCode = code;

      if (!state.targets.length) {
        console.log(`[Códigos] Detectado ${code} en ${remote} (sin destinos !contraseña activos aún).`);
        continue;
      }

      for (const targetJid of state.targets) {
        await sender.sendText(targetJid, code);
        await sender.sendText(targetJid, code);
      }
      console.log(`[Códigos] Detectado ${code} en ${remote} -> enviado x2 a ${state.targets.length} destino(s).`);
    }
  };

  const handleCommand = async (jid, text) => {
    const lower = text.trim().toLowerCase();
    if (
      lower !== "!contraseña" &&
      lower !== "!contrasena" &&
      !lower.startsWith("!contraseña ") &&
      !lower.startsWith("!contrasena ")
    ) {
      return false;
    }

    const arg = lower.replace(/^!contrase(?:ñ|n)a\s*/, "").trim();
    const state = loadState();
    const isActiveHere = state.targets.includes(jid);

    if (arg === "estado" || arg === "status") {
      await sender.sendText(
        jid,
        isActiveHere
          ? "🔑 *Códigos:* ACTIVADO en este chat."
          : "🔒 *Códigos:* DESACTIVADO en este chat."
      );
      return true;
    }

    if (arg === "off" || (isActiveHere && !arg)) {
      state.targets = state.targets.filter((t) => t !== jid);
      saveState(state);
      await sender.sendText(jid, "🔒 *Códigos desactivados* en este chat. Ya no reenviaré contraseñas acá.");
      return true;
    }

    if (!isActiveHere) {
      state.targets.push(jid);
      saveState(state);
    }
    await sender.sendText(
      jid,
      "🔑 *Códigos activados* en este chat. Apenas detecte una contraseña en algún grupo/canal, la mando acá x2."
    );
    if (lastCode) {
      await sender.sendText(jid, lastCode);
      await sender.sendText(jid, lastCode);
    }
    return true;
  };

  return { handleIncomingCode, handleCommand };
};

module.exports = { createCodigosModule };
