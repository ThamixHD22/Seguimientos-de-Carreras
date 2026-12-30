const { execFile } = require("child_process");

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

const createTelefonoModule = ({ sender }) => {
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

    return false;
  };

  return { handleCommand };
};

module.exports = { createTelefonoModule };
