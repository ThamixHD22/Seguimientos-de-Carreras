const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");
const pino = require("pino");
const qrcode = require("qrcode-terminal");
const QRCode = require("qrcode");
const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
} = require("@whiskeysockets/baileys");

const CONFIG_PATH = path.join(__dirname, "config.json");
const STATE_PATH = path.join(__dirname, "sent_state.json");
const AUTH_DIR = path.join(__dirname, "auth_info");
const QR_PNG_PATH = path.join(__dirname, "qr.png");
const QR_HTML_PATH = path.join(__dirname, "qr.html");
let qrWindowOpened = false;

if (!fs.existsSync(CONFIG_PATH)) {
  console.error("Falta config.json. Copiá config.example.json a config.json y poné los números de teléfono.");
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
const FIREBASE_ENDPOINT = `${String(config.firebaseUrl).replace(/\/+$/, "")}/salas/${encodeURIComponent(config.room || "gustavo-flor")}.json`;
const POLL_MS = Math.max(15, Number(config.pollSeconds) || 30) * 1000;
const DIGEST_HOUR = Number.isFinite(Number(config.dailyDigestHour)) ? Number(config.dailyDigestHour) : 9;

const isScheduledDue = (dateStr, timeStr) => {
  if (!dateStr) return false;
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return false;
  const [hh, mm] = (timeStr || "09:00").split(":").map(Number);
  const target = new Date(y, m - 1, d, Number.isFinite(hh) ? hh : 9, Number.isFinite(mm) ? mm : 0, 0, 0);
  return Date.now() >= target.getTime();
};

const loadSentState = () => {
  if (fs.existsSync(STATE_PATH)) {
    try {
      return JSON.parse(fs.readFileSync(STATE_PATH, "utf8"));
    } catch {
      // Fallback to fresh state
    }
  }
  return { initialized: false, sentNoteIds: [], sentHighRemIds: [], lastDigestDate: "" };
};

const saveSentState = (st) => {
  fs.writeFileSync(STATE_PATH, JSON.stringify(st, null, 2), "utf8");
};

const toJid = (phone) => {
  const digits = String(phone || "").replace(/\D/g, "");
  return digits ? `${digits}@s.whatsapp.net` : null;
};

const todayIso = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const daysUntil = (iso) => {
  if (!iso) return null;
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return null;
  const target = new Date(y, m - 1, d);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target.getTime() - today.getTime()) / 86400000);
};

let sock = null;
let isReady = false;
let pollTimer = null;

const resolvedJids = new Map();

const resolveJid = async (phone) => {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return null;
  if (resolvedJids.has(digits)) return resolvedJids.get(digits);

  const candidates = [digits];
  if (digits.startsWith("549") && digits.length === 13) {
    candidates.push(`54${digits.slice(3)}`);
  } else if (digits.startsWith("54") && !digits.startsWith("549") && digits.length === 12) {
    candidates.push(`549${digits.slice(2)}`);
  }

  for (const cand of candidates) {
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

const sendWhatsApp = async (profileId, text) => {
  if (!sock || !isReady) return false;
  const phone = config.phones && config.phones[profileId];
  const jid = await resolveJid(phone);
  if (!jid) return false;
  try {
    await sock.sendMessage(jid, { text });
    console.log(`Mensaje enviado a ${profileId} (${jid})`);
    return true;
  } catch (err) {
    console.error(`Error enviando mensaje a ${profileId} (${jid}):`, err?.data || err?.message || err);
    return false;
  }
};

const sendWhatsAppImage = async (profileId, imageDataUrl, caption) => {
  if (!sock || !isReady) return false;
  const phone = config.phones && config.phones[profileId];
  const jid = await resolveJid(phone);
  if (!jid) return false;
  try {
    const base64 = String(imageDataUrl || "").split(",")[1];
    if (base64) {
      await sock.sendMessage(jid, { image: Buffer.from(base64, "base64"), caption });
      console.log(`Instantánea enviada a ${profileId} (${jid})`);
      return true;
    }
  } catch (err) {
    console.error(`Error enviando foto a ${profileId}, reintentando como texto:`, err?.data || err?.message || err);
  }
  return sendWhatsApp(profileId, caption);
};

const checkFirebaseAndNotify = async () => {
  if (!isReady) return;
  try {
    const res = await fetch(FIREBASE_ENDPOINT);
    if (!res.ok) return;
    const payload = await res.json();
    const data = payload && payload.data;
    if (!data || !Array.isArray(data.profiles)) return;

    const sent = loadSentState();
    const loveNotes = Array.isArray(data.loveNotes) ? data.loveNotes : [];
    const reminders = Array.isArray(data.reminders) ? data.reminders : [];
    const exams = Array.isArray(data.exams) ? data.exams : [];
    const stories = Array.isArray(data.stories) ? data.stories : [];

    // En el primer arranque, marcamos las notas, recordatorios e instantáneas existentes como vistos.
    const sentRemList = Array.isArray(sent.sentRemIds) ? sent.sentRemIds : (sent.sentHighRemIds || []);
    const sentStoryList = Array.isArray(sent.sentStoryIds) ? sent.sentStoryIds : [];
    if (!sent.initialized) {
      sent.sentNoteIds = loveNotes
        .filter((n) => n.notifyMode !== "scheduled" || isScheduledDue(n.notifyDate, n.notifyTime))
        .map((n) => n.id);
      sent.sentRemIds = reminders
        .filter((r) => r.notifyMode !== "scheduled" || isScheduledDue(r.notifyDate, r.notifyTime))
        .map((r) => r.id);
      sent.sentStoryIds = stories.map((s) => s.id);
      sent.initialized = true;
      saveSentState(sent);
      console.log("Estado inicial sincronizado. Esperando nuevos recordatorios, notitas e instantáneas...");
      return;
    }
    sent.sentRemIds = sentRemList;
    sent.sentStoryIds = sentStoryList;

    // 1. Notitas de apoyo (al momento o en la fecha/hora programada)
    for (const note of loveNotes) {
      if (sent.sentNoteIds.includes(note.id)) continue;
      if (note.notifyMode === "none") continue;
      if (note.notifyMode === "scheduled" && !isScheduledDue(note.notifyDate, note.notifyTime)) continue;
      const fromProf = data.profiles.find((p) => p.id === note.fromProfileId);
      const fromName = fromProf ? fromProf.name : "Tu pareja";
      const ok = await sendWhatsApp(
        note.toProfileId,
        `💌 *Notita de ${fromName}:*\n${note.message}`
      );
      if (ok) {
        sent.sentNoteIds.push(note.id);
        saveSentState(sent);
      }
    }

    // 2. Recordatorios (al momento o en la fecha/hora programada)
    for (const rem of reminders) {
      if (rem.done || sent.sentRemIds.includes(rem.id)) continue;
      const mode = rem.notifyMode || (rem.priority === "alta" ? "now" : "none");
      if (mode === "none") continue;
      if (mode === "scheduled" && !isScheduledDue(rem.notifyDate, rem.notifyTime)) continue;
      const when = rem.date ? `\n📅 Fecha límite: ${rem.date}` : "";
      const extra = rem.notes ? `\n📝 ${rem.notes}` : "";
      const titlePrefix = rem.priority === "alta" ? "🔔 *Recordatorio importante:*" : "🔔 *Recordatorio:*";
      const ok = await sendWhatsApp(
        rem.profileId,
        `${titlePrefix}\n${rem.title}${when}${extra}`
      );
      if (ok) {
        sent.sentRemIds.push(rem.id);
        saveSentState(sent);
      }
    }

    // 3. Instantáneas nuevas -> envía la foto y aviso a la otra persona
    for (const story of stories) {
      if (!story || !story.id || sent.sentStoryIds.includes(story.id)) continue;
      const author = data.profiles.find((p) => p.id === story.authorId);
      const authorName = author ? author.name : "Tu pareja";
      const captionLines = [`📸 *Nueva instantánea de ${authorName}*`];
      if (story.caption) captionLines.push(story.caption);
      captionLines.push("Mirala en la app: https://thamixhd22.github.io/Seguimientos-de-Carreras/");
      const caption = captionLines.join("\n");

      const recipients = data.profiles.filter((p) => p.id !== story.authorId);
      let anySent = false;
      for (const rec of recipients) {
        const ok = await sendWhatsAppImage(rec.id, story.imageData, caption);
        if (ok) anySent = true;
      }
      if (anySent) {
        sent.sentStoryIds.push(story.id);
        saveSentState(sent);
      }
    }

    // 4. Resumen diario a la hora configurada (recordatorios de hoy/mañana y mesas próximas)
    const now = new Date();
    const today = todayIso();
    if (now.getHours() >= DIGEST_HOUR && sent.lastDigestDate !== today) {
      for (const prof of data.profiles) {
        const dueReminders = reminders.filter((r) => {
          if (r.profileId !== prof.id || r.done) return false;
          const d = daysUntil(r.date);
          return d !== null && d <= 1;
        });
        const soonExams = exams.filter((ex) => {
          if (ex.profileId !== prof.id || ex.status === "rendida" || ex.status === "ausente") return false;
          const d = daysUntil(ex.examDate);
          return d !== null && d >= 0 && d <= 3;
        });

        if (dueReminders.length || soonExams.length) {
          const lines = [`☀️ *Resumen de hoy para ${prof.name}:*`];
          if (dueReminders.length) {
            lines.push("\n*Recordatorios:*");
            for (const r of dueReminders) {
              const d = daysUntil(r.date);
              const tag = d < 0 ? "Atrasado" : d === 0 ? "Hoy" : "Mañana";
              lines.push(`• [${tag}] ${r.title}`);
            }
          }
          if (soonExams.length) {
            lines.push("\n*Mesas próximas:*");
            for (const ex of soonExams) {
              const sub = (prof.subjects || []).find((s) => s.id === ex.subjectId);
              const d = daysUntil(ex.examDate);
              const tag = d === 0 ? "Hoy" : d === 1 ? "Mañana" : `En ${d} días`;
              lines.push(`• [${tag}] ${sub ? sub.name : "Mesa"} (${ex.examDate}${ex.time ? ` ${ex.time} hs` : ""})`);
            }
          }
          await sendWhatsApp(prof.id, lines.join("\n"));
        }
      }
      sent.lastDigestDate = today;
      saveSentState(sent);
    }
  } catch (err) {
    console.error("Error consultando Firebase:", err.message);
  }
};

const startBot = async () => {
  const { state, saveCreds } = await useMultiFileAuthState(AUTH_DIR);
  const { version } = await fetchLatestBaileysVersion();

  sock = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: "silent" }),
    printQRInTerminal: false,
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", async (update) => {
    const { connection, lastDisconnect, qr } = update;
    if (qr) {
      console.log("\nEscaneá este QR con el WhatsApp del celular extra (Dispositivos vinculados):");
      qrcode.generate(qr, { small: true });
      try {
        await QRCode.toFile(QR_PNG_PATH, qr, { width: 320, margin: 2 });
        fs.writeFileSync(
          QR_HTML_PATH,
          `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta http-equiv="refresh" content="3"><title>Vincular WhatsApp Bot</title><style>body{font-family:sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#111418;color:#eef1f5}img{background:#fff;padding:14px;border-radius:12px;margin:16px 0}</style></head><body><h2>Escaneá este QR con el celular extra</h2><p>WhatsApp → Dispositivos vinculados → Vincular un dispositivo</p><img src="./qr.png?t=${Date.now()}" alt="QR WhatsApp" /><small>Se actualiza solo cada 3 segundos</small></body></html>`,
          "utf8"
        );
        if (!qrWindowOpened && process.platform === "win32") {
          qrWindowOpened = true;
          exec(`start "" "${QR_HTML_PATH}"`);
        }
      } catch {
        // Ignore QR image write errors
      }
    }
    if (connection === "open") {
      isReady = true;
      qrWindowOpened = false;
      try { if (fs.existsSync(QR_PNG_PATH)) fs.unlinkSync(QR_PNG_PATH); } catch {}
      try { if (fs.existsSync(QR_HTML_PATH)) fs.unlinkSync(QR_HTML_PATH); } catch {}
      console.log("WhatsApp conectado correctamente.");
      checkFirebaseAndNotify();
      clearInterval(pollTimer);
      pollTimer = setInterval(checkFirebaseAndNotify, POLL_MS);
    } else if (connection === "close") {
      isReady = false;
      clearInterval(pollTimer);
      const code = lastDisconnect?.error?.output?.statusCode;
      const shouldReconnect = code !== DisconnectReason.loggedOut;
      console.log("Conexión cerrada. Reconectando:", shouldReconnect);
      if (shouldReconnect) {
        setTimeout(startBot, 5000);
      }
    }
  });
};

startBot();
