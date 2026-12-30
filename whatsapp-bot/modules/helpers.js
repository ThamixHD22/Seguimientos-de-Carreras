const fs = require("fs");

const normalizeDigits = (phone) => String(phone || "").replace(/\D/g, "");

const toJid = (phone) => {
  const digits = normalizeDigits(phone);
  return digits ? `${digits}@s.whatsapp.net` : null;
};

const extractMessageText = (msg) => {
  const m = msg?.message;
  if (!m) return "";
  if (m.conversation) return m.conversation;
  if (m.extendedTextMessage?.text) return m.extendedTextMessage.text;
  if (m.imageMessage?.caption) return m.imageMessage.caption;
  if (m.videoMessage?.caption) return m.videoMessage.caption;
  if (m.documentMessage?.caption) return m.documentMessage.caption;
  if (m.documentWithCaptionMessage?.message?.documentMessage?.caption) {
    return m.documentWithCaptionMessage.message.documentMessage.caption;
  }
  return "";
};

const extractDocumentMessage = (msg) => {
  const m = msg?.message;
  if (!m) return null;
  if (m.documentMessage) return m.documentMessage;
  if (m.documentWithCaptionMessage?.message?.documentMessage) {
    return m.documentWithCaptionMessage.message.documentMessage;
  }
  return null;
};

const extractAudioMessage = (msg) => {
  const m = msg?.message;
  if (!m) return null;
  if (m.audioMessage) return m.audioMessage;
  return null;
};

const buildPhoneVariants = (digits) => {
  const variants = new Set();
  if (!digits) return variants;
  variants.add(digits);
  if (digits.startsWith("549") && digits.length === 13) {
    variants.add(`54${digits.slice(3)}`);
  } else if (digits.startsWith("54") && !digits.startsWith("549") && digits.length === 12) {
    variants.add(`549${digits.slice(2)}`);
  }
  return variants;
};

const createSender = ({ getSock, isReady, config, configPath }) => {
  const resolvedJids = new Map();
  const botSentIds = new Set();

  const rememberSentId = (id) => {
    if (!id) return;
    botSentIds.add(id);
    if (botSentIds.size > 200) {
      const first = botSentIds.values().next().value;
      botSentIds.delete(first);
    }
  };

  const resolveJid = async (phone) => {
    const sock = getSock();
    const digits = normalizeDigits(phone);
    if (!digits) return null;
    if (resolvedJids.has(digits)) return resolvedJids.get(digits);
    if (!sock) return toJid(digits);

    for (const cand of buildPhoneVariants(digits)) {
      try {
        const [result] = await sock.onWhatsApp(cand);
        if (result && result.exists && result.jid) {
          console.log(`Número ${digits} resuelto a JID: ${result.jid}`);
          resolvedJids.set(digits, result.jid);
          return result.jid;
        }
      } catch (err) {
        console.error(`Error consultando onWhatsApp(${cand}):`, err.message);
      }
    }
    return toJid(digits);
  };

  const sendText = async (jid, text) => {
    const sock = getSock();
    if (!sock || !isReady() || !jid) return false;
    try {
      const sent = await sock.sendMessage(jid, { text });
      rememberSentId(sent?.key?.id);
      return true;
    } catch (err) {
      console.error(`Error enviando mensaje a ${jid}:`, err?.data || err?.message || err);
      return false;
    }
  };

  const sendToProfile = async (profileId, text) => {
    const phone = config.phones && config.phones[profileId];
    const jid = await resolveJid(phone);
    if (!jid) return false;
    const ok = await sendText(jid, text);
    if (ok) console.log(`Mensaje enviado a ${profileId} (${jid})`);
    return ok;
  };

  const allowedSet = new Set();
  const rawAllowed = Array.isArray(config.allowedNumbers) && config.allowedNumbers.length
    ? config.allowedNumbers
    : Object.values(config.phones || {});

  for (const num of rawAllowed) {
    for (const variant of buildPhoneVariants(normalizeDigits(num))) {
      allowedSet.add(variant);
    }
  }

  const allowedGroups = new Set(
    Array.isArray(config.allowedGroups) ? config.allowedGroups.filter(Boolean) : []
  );

  const addAllowedNumber = (digits) => {
    if (!digits || allowedSet.has(digits)) return;
    for (const variant of buildPhoneVariants(digits)) {
      allowedSet.add(variant);
    }
    if (!Array.isArray(config.allowedNumbers)) config.allowedNumbers = [];
    if (!config.allowedNumbers.includes(digits)) {
      config.allowedNumbers.push(digits);
      if (configPath) {
        try {
          fs.writeFileSync(configPath, JSON.stringify(config, null, 2), "utf8");
          console.log(`[Auth] Número agregado automáticamente: ${digits}`);
        } catch (err) {
          console.error("[Auth] No se pudo guardar allowedNumbers:", err.message);
        }
      }
    }
  };

  const isAuthorizedMessage = (msg) => {
    if (!msg?.key) return false;
    if (botSentIds.has(msg.key.id)) return false;
    const remote = msg.key.remoteJid || "";
    if (remote === "status@broadcast") return false;

    const isGroup = remote.endsWith("@g.us");
    if (isGroup) {
      if (allowedGroups.has(remote)) return true;
      if (!config.allowGroups) return false;
    }

    if (msg.key.fromMe) return true;

    const candidates = isGroup
      ? [msg.key.participant, msg.key.participantAlt]
      : [remote, msg.key.remoteJidAlt, msg.key.participant, msg.key.participantAlt];

    for (const jid of candidates) {
      if (!jid) continue;
      const digits = normalizeDigits(jid.split("@")[0].split(":")[0]);
      if (digits && allowedSet.has(digits)) return true;
    }

    // En privado, si no está deshabilitado, cualquiera que escriba se agrega automáticamente
    if (!isGroup && config.allowAllPrivate !== false) {
      const senderJid = msg.key.remoteJidAlt || remote;
      const digits = normalizeDigits(senderJid.split("@")[0].split(":")[0]);
      if (digits) addAllowedNumber(digits);
      return true;
    }

    return false;
  };

  const isBotSent = (id) => Boolean(id && botSentIds.has(id));

  return {
    resolveJid,
    sendText,
    sendToProfile,
    isAuthorizedMessage,
    isBotSent,
  };
};

module.exports = {
  normalizeDigits,
  toJid,
  extractMessageText,
  extractDocumentMessage,
  extractAudioMessage,
  createSender,
};
