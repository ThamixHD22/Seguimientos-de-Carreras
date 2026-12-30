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

const {
  extractMessageText,
  extractDocumentMessage,
  extractAudioMessage,
  createSender,
} = require("./modules/helpers");
const { createSeguimientosModule } = require("./modules/seguimientos");
const { createRecordatoriosModule } = require("./modules/recordatorios");
const { createStockCasaModule } = require("./modules/stockCasa");
const { createImpresoraModule } = require("./modules/impresora");
const { createCodigosModule } = require("./modules/codigos");
const { createTelefonoModule } = require("./modules/telefono");

const CONFIG_PATH = path.join(__dirname, "config.json");
const STATE_PATH = path.join(__dirname, "sent_state.json");
const REMINDERS_PATH = path.join(__dirname, "reminders.json");
const CODIGOS_STATE_PATH = path.join(__dirname, "codigos_state.json");
const TMP_PRINTS_DIR = path.join(__dirname, "tmp_prints");
const AUTH_DIR = path.join(__dirname, "auth_info");
const QR_PNG_PATH = path.join(__dirname, "qr.png");
const QR_HTML_PATH = path.join(__dirname, "qr.html");

if (!fs.existsSync(CONFIG_PATH)) {
  console.error("Falta config.json. Copiá config.example.json a config.json y configurá tus datos.");
  process.exit(1);
}

if (process.platform === "android" || process.env.TERMUX_VERSION) {
  exec("termux-wake-lock", (err) => {
    if (!err) console.log("termux-wake-lock activado.");
  });
}

const config = JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));

let sock = null;
let ready = false;
let qrWindowOpened = false;
let reconnectTimer = null;
let cachedVersion = null;

const getSock = () => sock;
const isReady = () => ready;

const sender = createSender({ getSock, isReady, config, configPath: CONFIG_PATH });
const seguimientos = createSeguimientosModule({ config, sender, isReady, statePath: STATE_PATH });
const recordatorios = createRecordatoriosModule({ sender, isReady, remindersPath: REMINDERS_PATH });
const stockCasa = createStockCasaModule({ config, sender });
const impresora = createImpresoraModule({ config, sender, getSock, tmpDir: TMP_PRINTS_DIR });
const codigos = createCodigosModule({ sender, statePath: CODIGOS_STATE_PATH });
const telefono = createTelefonoModule({ sender, getSock, tmpDir: TMP_PRINTS_DIR });

const HELP_MENU = [
  "🤖 *Comandos del Bot:*",
  "• `!rec <cuando> <mensaje>` — Crear recordatorio personal",
  "• `!recs` — Ver recordatorios pendientes",
  "• `!borrar <número>` — Eliminar un recordatorio",
  "• `!compras` / `!faltantes` — Ver qué falta comprar en StockCasa",
  "• `!stock <producto>` — Buscar un producto en StockCasa",
  "• `!contraseña` — Activar/desactivar reenvío de códigos en este chat",
  "• `!impresora` — Ver estado de la HP 410",
  "• `!bateria` / `!foto` / `!foto frontal` — Estado y cámara del teléfono",
  "• `!decir <texto>` / `!volumen <0-15>` / `!parar` — Parlante del teléfono",
  "• *Enviar audio o nota de voz* — Lo reproduce en el teléfono",
  "• *Enviar PDF, Word (.doc/.docx) o Excel (.xls/.xlsx)* — Lo imprime directo en la HP 410",
].join("\n");

const handleIncomingMessage = async (msg) => {
  await codigos.handleIncomingCode(msg);

  if (!sender.isAuthorizedMessage(msg)) return;

  const jid = msg.key.remoteJid;
  const text = extractMessageText(msg).trim();
  const docMsg = extractDocumentMessage(msg);
  const audioMsg = extractAudioMessage(msg);

  if (docMsg) {
    const handledPdf = await impresora.handlePdfMessage(jid, msg, docMsg, text);
    if (handledPdf) return;
  }

  if (audioMsg) {
    const handledAudio = await telefono.handleAudioMessage(jid, msg, audioMsg);
    if (handledAudio) return;
  }

  if (!text) return;

  const lower = text.toLowerCase();
  if (lower === "!ayuda" || lower === "!help" || lower === "!menu") {
    await sender.sendText(jid, HELP_MENU);
    return;
  }
  if (lower === "!id") {
    await sender.sendText(jid, `🆔 Chat JID: \`${jid}\``);
    return;
  }

  if (await recordatorios.handleCommand(jid, text)) return;
  if (await stockCasa.handleCommand(jid, text)) return;
  if (await codigos.handleCommand(jid, text)) return;
  if (await telefono.handleCommand(jid, text)) return;
  await impresora.handleCommand(jid, text);
};

const scheduleReconnect = (delayMs = 5000) => {
  if (reconnectTimer) return;
  reconnectTimer = setTimeout(() => {
    reconnectTimer = null;
    startBot();
  }, delayMs);
};

const startBot = async () => {
  try {
    const { state, saveCreds } = await useMultiFileAuthState(AUTH_DIR);
    try {
      const latest = await fetchLatestBaileysVersion();
      cachedVersion = latest.version;
    } catch (err) {
      console.warn("No se pudo consultar la última versión de WA, reintentando con caché:", err.message);
    }

    sock = makeWASocket({
      ...(cachedVersion ? { version: cachedVersion } : {}),
      auth: state,
      logger: pino({ level: "silent" }),
      printQRInTerminal: false,
      keepAliveIntervalMs: 25000,
    });

    sock.ev.on("creds.update", saveCreds);

    sock.ev.on("messages.upsert", async ({ messages, type }) => {
      if (type !== "notify" || !Array.isArray(messages)) return;
      for (const msg of messages) {
        try {
          await handleIncomingMessage(msg);
        } catch (err) {
          console.error("Error procesando mensaje entrante:", err.message);
        }
      }
    });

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
        ready = true;
        qrWindowOpened = false;
        if (reconnectTimer) {
          clearTimeout(reconnectTimer);
          reconnectTimer = null;
        }
        try { if (fs.existsSync(QR_PNG_PATH)) fs.unlinkSync(QR_PNG_PATH); } catch {}
        try { if (fs.existsSync(QR_HTML_PATH)) fs.unlinkSync(QR_HTML_PATH); } catch {}
        console.log("WhatsApp conectado correctamente (Bot unificado activo).");
        seguimientos.start();
        recordatorios.start();
      } else if (connection === "close") {
        ready = false;
        seguimientos.stop();
        recordatorios.stop();
        const code = lastDisconnect?.error?.output?.statusCode;
        const shouldReconnect = code !== DisconnectReason.loggedOut;
        console.log(`Conexión cerrada (código ${code ?? "desconocido"}). Reconectando:`, shouldReconnect);
        if (shouldReconnect) {
          scheduleReconnect(5000);
        }
      }
    });
  } catch (err) {
    ready = false;
    console.error("Error iniciando Baileys, reintentando en 10s:", err.message);
    scheduleReconnect(10000);
  }
};

process.on("unhandledRejection", (err) => {
  console.error("UnhandledRejection:", err?.message || err);
});

process.on("uncaughtException", (err) => {
  console.error("UncaughtException:", err?.message || err);
});

startBot();
