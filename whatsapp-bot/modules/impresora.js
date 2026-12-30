const fs = require("fs");
const path = require("path");
const { execFile } = require("child_process");
const { downloadMediaMessage } = require("@whiskeysockets/baileys");

// Codificador/decodificador IPP mínimo en Node.js puro (RFC 8010 / 8011)
const encodeIppString = (tag, name, value) => {
  const nameBuf = Buffer.from(name, "utf8");
  const valBuf = Buffer.from(value, "utf8");
  const buf = Buffer.alloc(1 + 2 + nameBuf.length + 2 + valBuf.length);
  let o = 0;
  buf.writeUInt8(tag, o); o += 1;
  buf.writeUInt16BE(nameBuf.length, o); o += 2;
  nameBuf.copy(buf, o); o += nameBuf.length;
  buf.writeUInt16BE(valBuf.length, o); o += 2;
  valBuf.copy(buf, o);
  return buf;
};

const buildIppGetAttributesRequest = (printerUri) => {
  const header = Buffer.alloc(8);
  header.writeUInt16BE(0x0200, 0); // IPP 2.0
  header.writeUInt16BE(0x000b, 2); // Get-Printer-Attributes
  header.writeUInt32BE(1, 4);      // request-id

  return Buffer.concat([
    header,
    Buffer.from([0x01]), // operation-attributes-tag
    encodeIppString(0x47, "attributes-charset", "utf-8"),
    encodeIppString(0x48, "attributes-natural-language", "es-ar"),
    encodeIppString(0x45, "printer-uri", printerUri),
    encodeIppString(0x44, "requested-attributes", "printer-name"),
    encodeIppString(0x44, "", "printer-state"),
    encodeIppString(0x44, "", "document-format-supported"),
    Buffer.from([0x03]), // end-of-attributes-tag
  ]);
};

const buildIppPrintJobRequest = (printerUri, jobName, docFormat, pdfBuffer) => {
  const header = Buffer.alloc(8);
  header.writeUInt16BE(0x0200, 0); // IPP 2.0
  header.writeUInt16BE(0x0002, 2); // Print-Job
  header.writeUInt32BE(2, 4);      // request-id

  const attrs = Buffer.concat([
    header,
    Buffer.from([0x01]), // operation-attributes-tag
    encodeIppString(0x47, "attributes-charset", "utf-8"),
    encodeIppString(0x48, "attributes-natural-language", "es-ar"),
    encodeIppString(0x45, "printer-uri", printerUri),
    encodeIppString(0x42, "requesting-user-name", "whatsapp-bot"),
    encodeIppString(0x42, "job-name", jobName || "documento.pdf"),
    encodeIppString(0x49, "document-format", docFormat),
    Buffer.from([0x03]), // end-of-attributes-tag
  ]);

  return Buffer.concat([attrs, pdfBuffer]);
};

const parseIppResponse = (buf) => {
  if (!Buffer.isBuffer(buf) || buf.length < 8) {
    return { statusCode: -1, attributes: {} };
  }
  const statusCode = buf.readUInt16BE(2);
  const attributes = {};
  let o = 8;
  let lastName = "";

  while (o < buf.length) {
    const tag = buf.readUInt8(o++);
    if (tag === 0x03) break; // end-of-attributes
    if (tag <= 0x0f) continue; // delimiter tag
    if (o + 2 > buf.length) break;
    const nameLen = buf.readUInt16BE(o); o += 2;
    if (o + nameLen + 2 > buf.length) break;
    const name = buf.toString("utf8", o, o + nameLen); o += nameLen;
    if (name) lastName = name;
    const valLen = buf.readUInt16BE(o); o += 2;
    if (o + valLen > buf.length) break;

    let val;
    if (tag === 0x21 || tag === 0x23) {
      val = valLen === 4 ? buf.readInt32BE(o) : buf.toString("hex", o, o + valLen);
    } else {
      val = buf.toString("utf8", o, o + valLen);
    }
    o += valLen;

    if (lastName) {
      if (!attributes[lastName]) attributes[lastName] = [];
      attributes[lastName].push(val);
    }
  }
  return { statusCode, attributes };
};

const sendIppRequest = async (httpUrl, bodyBuffer) => {
  const res = await fetch(httpUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/ipp",
      "Content-Length": String(bodyBuffer.length),
    },
    body: bodyBuffer,
  });
  const arrayBuf = await res.arrayBuffer();
  const parsed = parseIppResponse(Buffer.from(arrayBuf));
  return { httpStatus: res.status, ...parsed };
};

const printViaCups = (printerName, filePath) => {
  return new Promise((resolve, reject) => {
    const args = printerName ? ["-d", printerName, filePath] : [filePath];
    execFile("lp", args, (err, stdout, stderr) => {
      if (err) {
        reject(new Error(stderr || err.message));
        return;
      }
      resolve(stdout.trim());
    });
  });
};

const OFFICE_EXTENSIONS = new Set([
  ".doc", ".docx", ".xls", ".xlsx", ".odt", ".ods", ".rtf", ".txt",
]);

const OFFICE_MIMETYPES = new Set([
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.oasis.opendocument.text",
  "application/vnd.oasis.opendocument.spreadsheet",
  "text/plain",
]);

const runLibreOfficeConvert = (cmd, inputPath, outDir) => {
  return new Promise((resolve, reject) => {
    execFile(
      cmd,
      ["--headless", "--convert-to", "pdf", "--outdir", outDir, inputPath],
      (err, stdout, stderr) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(stdout || stderr);
      }
    );
  });
};

const convertOfficeToPdfBuffer = async (buffer, fileName, tmpDir) => {
  if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });
  const ext = path.extname(fileName).toLowerCase() || ".docx";
  const baseName = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const inputPath = path.join(tmpDir, `${baseName}${ext}`);
  const outputPdfPath = path.join(tmpDir, `${baseName}.pdf`);

  fs.writeFileSync(inputPath, buffer);
  try {
    let converted = false;
    let lastErr = null;
    for (const cmd of ["soffice", "libreoffice"]) {
      try {
        await runLibreOfficeConvert(cmd, inputPath, tmpDir);
        if (fs.existsSync(outputPdfPath)) {
          converted = true;
          break;
        }
      } catch (err) {
        lastErr = err;
      }
    }

    if (!converted) {
      if (lastErr && lastErr.code === "ENOENT") {
        throw new Error(
          "Para imprimir archivos Word/Excel necesito LibreOffice instalado en Termux (`pkg install x11-repo && pkg install libreoffice`)."
        );
      }
      throw new Error(`No pude convertir *${fileName}* a PDF: ${lastErr?.message || "error desconocido"}`);
    }

    return fs.readFileSync(outputPdfPath);
  } finally {
    try { if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath); } catch {}
    try { if (fs.existsSync(outputPdfPath)) fs.unlinkSync(outputPdfPath); } catch {}
  }
};

const createImpresoraModule = ({ config, sender, getSock, tmpDir }) => {
  const pCfg = config.printer || {};
  const mode = (pCfg.mode || "ipp").toLowerCase();
  const ip = pCfg.ip || "";
  const port = Number(pCfg.port) || 631;
  const ippPath = pCfg.ippPath || "/ipp/print";
  const httpUrl = ip ? `http://${ip}:${port}${ippPath}` : "";
  const printerUri = ip ? `ipp://${ip}:${port}${ippPath}` : "";

  const ensureTmpDir = () => {
    if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });
  };

  const checkPrinterStatus = async () => {
    if (mode === "cups") {
      return `🖨️ Modo configurado: *CUPS* (impresora: \`${pCfg.cupsPrinter || "predeterminada"}\`).`;
    }
    if (!ip) {
      return "⚠️ No hay IP de impresora configurada en `config.json -> printer.ip`.";
    }
    const reqBuf = buildIppGetAttributesRequest(printerUri);
    const resp = await sendIppRequest(httpUrl, reqBuf);
    const name = resp.attributes["printer-name"]?.[0] || "HP";
    const stateCode = resp.attributes["printer-state"]?.[0];
    const stateLabel = stateCode === 3 ? "Lista (idle)" : stateCode === 4 ? "Imprimiendo" : stateCode === 5 ? "Detenida" : `Estado ${stateCode}`;
    const formats = resp.attributes["document-format-supported"] || [];
    const pdfOk = formats.includes("application/pdf");

    return [
      `🖨️ *Impresora:* ${name} (${ip})`,
      `• *Estado:* ${stateLabel}`,
      `• *Acepta PDF directo por IPP:* ${pdfOk ? "Sí ✅" : "No ⚠️ (conviene usar `mode: cups` en Termux)"}`,
      formats.length ? `• *Formatos:* ${formats.join(", ")}` : "",
    ].filter(Boolean).join("\n");
  };

  const printPdfBuffer = async (pdfBuffer, fileName) => {
    if (mode === "cups") {
      ensureTmpDir();
      const safeName = `${Date.now()}-${(fileName || "doc.pdf").replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const filePath = path.join(tmpDir, safeName);
      fs.writeFileSync(filePath, pdfBuffer);
      try {
        const out = await printViaCups(pCfg.cupsPrinter, filePath);
        return { ok: true, detail: out || "Enviado a la cola de CUPS." };
      } finally {
        try { fs.unlinkSync(filePath); } catch {}
      }
    }

    if (!ip) {
      throw new Error("Falta `printer.ip` en `config.json`.");
    }

    const reqBuf = buildIppPrintJobRequest(printerUri, fileName, "application/pdf", pdfBuffer);
    const resp = await sendIppRequest(httpUrl, reqBuf);

    if (resp.statusCode >= 0 && resp.statusCode <= 0x00ff) {
      const jobId = resp.attributes["job-id"]?.[0];
      return { ok: true, detail: jobId ? `Trabajo #${jobId} enviado por IPP.` : "Trabajo enviado por IPP." };
    }

    if (resp.statusCode === 0x040a) {
      throw new Error(
        "La HP no acepta PDF directo por IPP (`document-format-not-supported`). Instalá `cups` en Termux y cambiá `printer.mode` a `\"cups\"` en `config.json`."
      );
    }

    const msg = resp.attributes["status-message"]?.[0] || `IPP status 0x${resp.statusCode.toString(16)}`;
    throw new Error(`La impresora rechazó el trabajo: ${msg}`);
  };

  const handleCommand = async (jid, text) => {
    const lower = text.trim().toLowerCase();
    if (lower === "!impresora" || lower === "!printer") {
      try {
        const info = await checkPrinterStatus();
        await sender.sendText(jid, info);
      } catch (err) {
        await sender.sendText(jid, `❌ No pude conectar con la impresora (${ip}): ${err.message}`);
      }
      return true;
    }
    return false;
  };

  const handlePdfMessage = async (jid, msg, docMsg, captionText) => {
    const fileName = docMsg.fileName || "documento.pdf";
    const ext = path.extname(fileName).toLowerCase();
    const mime = (docMsg.mimetype || "").toLowerCase();
    const isPdf = mime === "application/pdf" || ext === ".pdf";
    const isOffice = OFFICE_EXTENSIONS.has(ext) || OFFICE_MIMETYPES.has(mime);
    if (!isPdf && !isOffice) return false;

    if (pCfg.requireCommandToPrint) {
      const cap = (captionText || "").trim().toLowerCase();
      if (!cap.startsWith("!imprimir") && !cap.startsWith("imprimir")) {
        return false;
      }
    }

    await sender.sendText(
      jid,
      isOffice
        ? `🖨️ Recibí *${fileName}*, convirtiendo a PDF y enviando a la impresora...`
        : `🖨️ Recibí *${fileName}*, enviando a la impresora...`
    );
    try {
      const sock = getSock();
      const rawBuffer = await downloadMediaMessage(
        msg,
        "buffer",
        {},
        { logger: console, reuploadRequest: sock.updateMediaMessage }
      );
      const pdfBuffer = isOffice
        ? await convertOfficeToPdfBuffer(rawBuffer, fileName, tmpDir)
        : rawBuffer;
      const printName = isOffice ? `${path.basename(fileName, ext)}.pdf` : fileName;
      const res = await printPdfBuffer(pdfBuffer, printName);
      await sender.sendText(jid, `✅ *Impresión enviada:* ${res.detail}`);
    } catch (err) {
      console.error("[Impresora]", err.message);
      await sender.sendText(jid, `❌ Error al imprimir *${fileName}*:\n${err.message}`);
    }
    return true;
  };

  return { handleCommand, handlePdfMessage };
};

module.exports = { createImpresoraModule };
