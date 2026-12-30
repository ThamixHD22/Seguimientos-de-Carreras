const fs = require("fs");

const isScheduledDue = (dateStr, timeStr) => {
  if (!dateStr) return false;
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return false;
  const [hh, mm] = (timeStr || "09:00").split(":").map(Number);
  const target = new Date(y, m - 1, d, Number.isFinite(hh) ? hh : 9, Number.isFinite(mm) ? mm : 0, 0, 0);
  return Date.now() >= target.getTime();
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

const createSeguimientosModule = ({ config, sender, isReady, statePath }) => {
  const FIREBASE_ENDPOINT = `${String(config.firebaseUrl).replace(/\/+$/, "")}/salas/${encodeURIComponent(config.room || "gustavo-flor")}.json`;
  const POLL_MS = Math.max(15, Number(config.pollSeconds) || 30) * 1000;
  const DIGEST_HOUR = Number.isFinite(Number(config.dailyDigestHour)) ? Number(config.dailyDigestHour) : 9;
  let pollTimer = null;

  const loadSentState = () => {
    if (fs.existsSync(statePath)) {
      try {
        return JSON.parse(fs.readFileSync(statePath, "utf8"));
      } catch {
        // Fallback to fresh state
      }
    }
    return { initialized: false, sentNoteIds: [], sentHighRemIds: [], lastDigestDate: "" };
  };

  const saveSentState = (st) => {
    fs.writeFileSync(statePath, JSON.stringify(st, null, 2), "utf8");
  };

  const checkFirebaseAndNotify = async () => {
    if (!isReady() || !config.firebaseUrl) return;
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
        console.log("[Seguimientos] Estado inicial sincronizado.");
        return;
      }
      sent.sentRemIds = sentRemList;
      sent.sentStoryIds = sentStoryList;

      // 1. Notitas de apoyo
      for (const note of loveNotes) {
        if (sent.sentNoteIds.includes(note.id)) continue;
        if (note.notifyMode === "none") continue;
        if (note.notifyMode === "scheduled" && !isScheduledDue(note.notifyDate, note.notifyTime)) continue;
        const fromProf = data.profiles.find((p) => p.id === note.fromProfileId);
        const fromName = fromProf ? fromProf.name : "Tu pareja";
        const ok = await sender.sendToProfile(
          note.toProfileId,
          `💌 *Notita de ${fromName}:*\n${note.message}`
        );
        if (ok) {
          sent.sentNoteIds.push(note.id);
          saveSentState(sent);
        }
      }

      // 2. Recordatorios de la app
      for (const rem of reminders) {
        if (rem.done || sent.sentRemIds.includes(rem.id)) continue;
        const mode = rem.notifyMode || (rem.priority === "alta" ? "now" : "none");
        if (mode === "none") continue;
        if (mode === "scheduled" && !isScheduledDue(rem.notifyDate, rem.notifyTime)) continue;
        const when = rem.date ? `\n📅 Fecha límite: ${rem.date}` : "";
        const extra = rem.notes ? `\n📝 ${rem.notes}` : "";
        const titlePrefix = rem.priority === "alta" ? "🔔 *Recordatorio importante:*" : "🔔 *Recordatorio:*";
        const ok = await sender.sendToProfile(
          rem.profileId,
          `${titlePrefix}\n${rem.title}${when}${extra}`
        );
        if (ok) {
          sent.sentRemIds.push(rem.id);
          saveSentState(sent);
        }
      }

      // 3. Instantáneas nuevas
      for (const story of stories) {
        if (!story || !story.id || sent.sentStoryIds.includes(story.id)) continue;
        const author = data.profiles.find((p) => p.id === story.authorId);
        const authorName = author ? author.name : "Tu pareja";
        const captionLines = [`📸 *${authorName} subió una nueva instantánea*`];
        if (story.caption) captionLines.push(`"${story.caption}"`);
        captionLines.push("Mirala en la app: https://thamixhd22.github.io/Seguimientos-de-Carreras/");
        const message = captionLines.join("\n");

        const recipients = data.profiles.filter((p) => p.id !== story.authorId);
        let anySent = false;
        for (const rec of recipients) {
          const ok = await sender.sendToProfile(rec.id, message);
          if (ok) anySent = true;
        }
        if (anySent) {
          sent.sentStoryIds.push(story.id);
          saveSentState(sent);
        }
      }

      // 4. Resumen diario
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
            await sender.sendToProfile(prof.id, lines.join("\n"));
          }
        }
        sent.lastDigestDate = today;
        saveSentState(sent);
      }
    } catch (err) {
      console.error("[Seguimientos] Error consultando Firebase:", err.message);
    }
  };

  const start = () => {
    checkFirebaseAndNotify();
    clearInterval(pollTimer);
    pollTimer = setInterval(checkFirebaseAndNotify, POLL_MS);
  };

  const stop = () => {
    clearInterval(pollTimer);
    pollTimer = null;
  };

  return { start, stop };
};

module.exports = { createSeguimientosModule };
