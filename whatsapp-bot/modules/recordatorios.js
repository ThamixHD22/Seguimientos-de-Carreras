const fs = require("fs");

const formatDateTime = (ts) => {
  const d = new Date(ts);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  return `${dd}/${mm} ${hh}:${mi}`;
};

const parseReminderInput = (rawText) => {
  const input = rawText.trim();
  const now = new Date();

  // 1. Relativo: "en 15m ...", "en 2h ...", "en 1d ..."
  let m = input.match(/^en\s+(\d+)\s*(m|min|mins|minuto|minutos|h|hr|hrs|hora|horas|d|dia|dias|días)\s+(.+)$/i);
  if (m) {
    const amount = Number(m[1]);
    const unit = m[2].toLowerCase();
    const text = m[3].trim();
    const mult = unit.startsWith("d") ? 86400000 : unit.startsWith("h") ? 3600000 : 60000;
    return { dueAt: Date.now() + amount * mult, text };
  }

  // 2. "hoy HH:MM ..." o "mañana HH:MM ..."
  m = input.match(/^(hoy|mañana|manana)\s+(\d{1,2}):(\d{2})\s+(.+)$/i);
  if (m) {
    const isTomorrow = m[1].toLowerCase() !== "hoy";
    const hh = Number(m[2]);
    const mm = Number(m[3]);
    const text = m[4].trim();
    if (hh > 23 || mm > 59) return null;
    const target = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (isTomorrow ? 1 : 0), hh, mm, 0, 0);
    return { dueAt: target.getTime(), text };
  }

  // 3. "DD/MM HH:MM ..." o "DD/MM/YYYY HH:MM ..."
  m = input.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\s+(\d{1,2}):(\d{2})\s+(.+)$/);
  if (m) {
    const day = Number(m[1]);
    const month = Number(m[2]) - 1;
    let year = m[3] ? Number(m[3]) : now.getFullYear();
    if (year < 100) year += 2000;
    const hh = Number(m[4]);
    const mm = Number(m[5]);
    const text = m[6].trim();
    if (month < 0 || month > 11 || day < 1 || day > 31 || hh > 23 || mm > 59) return null;
    const target = new Date(year, month, day, hh, mm, 0, 0);
    if (!m[3] && target.getTime() < now.getTime()) {
      target.setFullYear(year + 1);
    }
    return { dueAt: target.getTime(), text };
  }

  // 4. "YYYY-MM-DD HH:MM ..."
  m = input.match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{1,2}):(\d{2})\s+(.+)$/);
  if (m) {
    const target = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), 0, 0);
    if (Number.isNaN(target.getTime())) return null;
    return { dueAt: target.getTime(), text: m[6].trim() };
  }

  // 5. Solo "HH:MM ..." (hoy si todavía no pasó, sino mañana)
  m = input.match(/^(\d{1,2}):(\d{2})\s+(.+)$/);
  if (m) {
    const hh = Number(m[1]);
    const mm = Number(m[2]);
    const text = m[3].trim();
    if (hh > 23 || mm > 59) return null;
    const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm, 0, 0);
    if (target.getTime() <= now.getTime()) {
      target.setDate(target.getDate() + 1);
    }
    return { dueAt: target.getTime(), text };
  }

  return null;
};

const HELP_TEXT = [
  "⏰ *Cómo crear un recordatorio:*",
  "• `!rec en 30m sacar el agua`",
  "• `!rec 18:30 llamar al médico`",
  "• `!rec hoy 21:00 estudiar`",
  "• `!rec mañana 09:00 pagar la luz`",
  "• `!rec 15/01 10:00 turno dentista`",
  "",
  "Otros comandos: `!recs` (ver pendientes) | `!borrar 1` (eliminar)",
].join("\n");

const createRecordatoriosModule = ({ sender, isReady, remindersPath }) => {
  let checkTimer = null;

  const loadReminders = () => {
    if (!fs.existsSync(remindersPath)) return [];
    try {
      const data = JSON.parse(fs.readFileSync(remindersPath, "utf8"));
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  };

  const saveReminders = (items) => {
    fs.writeFileSync(remindersPath, JSON.stringify(items, null, 2), "utf8");
  };

  const checkDueReminders = async () => {
    if (!isReady()) return;
    const items = loadReminders();
    if (!items.length) return;

    const now = Date.now();
    const remaining = [];
    let changed = false;

    for (const item of items) {
      if (item.dueAt <= now) {
        const ok = await sender.sendText(item.jid, `⏰ *Recordatorio personal:*\n${item.text}`);
        if (ok) {
          changed = true;
          continue;
        }
      }
      remaining.push(item);
    }

    if (changed) {
      saveReminders(remaining);
    }
  };

  const handleCommand = async (jid, text) => {
    const lower = text.trim().toLowerCase();

    if (lower === "!recs" || lower === "!recordatorios") {
      const items = loadReminders()
        .filter((r) => r.jid === jid)
        .sort((a, b) => a.dueAt - b.dueAt);

      if (!items.length) {
        await sender.sendText(jid, "📭 No tenés recordatorios pendientes.");
        return true;
      }

      const lines = ["📋 *Tus recordatorios pendientes:*"];
      items.forEach((r, idx) => {
        lines.push(`${idx + 1}. [${formatDateTime(r.dueAt)}] ${r.text}`);
      });
      lines.push("\nPara borrar uno: `!borrar <número>`");
      await sender.sendText(jid, lines.join("\n"));
      return true;
    }

    if (lower.startsWith("!borrar ") || lower.startsWith("!del ")) {
      const numStr = text.trim().split(/\s+/)[1];
      const idx = Number(numStr) - 1;
      const all = loadReminders();
      const mine = all.filter((r) => r.jid === jid).sort((a, b) => a.dueAt - b.dueAt);

      if (!Number.isInteger(idx) || idx < 0 || idx >= mine.length) {
        await sender.sendText(jid, "❌ Número inválido. Usá `!recs` para ver la lista.");
        return true;
      }

      const targetId = mine[idx].id;
      const updated = all.filter((r) => r.id !== targetId);
      saveReminders(updated);
      await sender.sendText(jid, `🗑️ Recordatorio borrado: _${mine[idx].text}_`);
      return true;
    }

    if (lower === "!rec" || lower === "!recordar" || lower.startsWith("!rec ") || lower.startsWith("!recordar ")) {
      const body = text.trim().replace(/^!(rec|recordar)\s*/i, "");
      if (!body) {
        await sender.sendText(jid, HELP_TEXT);
        return true;
      }

      const parsed = parseReminderInput(body);
      if (!parsed || !parsed.text) {
        await sender.sendText(jid, `❌ No entendí la fecha/hora.\n\n${HELP_TEXT}`);
        return true;
      }

      const items = loadReminders();
      items.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        jid,
        text: parsed.text,
        dueAt: parsed.dueAt,
        createdAt: Date.now(),
      });
      saveReminders(items);

      await sender.sendText(
        jid,
        `✅ Recordatorio guardado para *${formatDateTime(parsed.dueAt)}*:\n${parsed.text}`
      );
      return true;
    }

    return false;
  };

  const start = () => {
    checkDueReminders();
    clearInterval(checkTimer);
    checkTimer = setInterval(checkDueReminders, 15000);
  };

  const stop = () => {
    clearInterval(checkTimer);
    checkTimer = null;
  };

  return { start, stop, handleCommand };
};

module.exports = { createRecordatoriosModule };
