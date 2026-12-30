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
