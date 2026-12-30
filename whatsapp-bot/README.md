# Bot de WhatsApp · Gustavo & Flor

Este bot lee tu base de Firebase (`salas/gustavo-flor`) y envía mensajes por WhatsApp usando tu número extra cuando:
- Llega una **notita de apoyo** nueva (aviso al instante).
- Se carga un **recordatorio importante** nuevo (aviso al instante).
- Todos los días a las **09:00 hs** (configurable) manda un resumen con los recordatorios que vencen hoy/mañana y las mesas de examen próximas.

## Cómo usarlo (una sola vez)

1. Instalá **Node.js** (versión LTS) desde `https://nodejs.org` si no lo tenés en tu PC.
2. En esta carpeta (`whatsapp-bot`), copiá `config.example.json` y renombralo a `config.json`.
3. Abrí `config.json` y poné los números reales de Gustavo y Flor con código de país (sin `+` ni espacios, ej: `5493794123456`).
4. Abrí PowerShell o la terminal dentro de `whatsapp-bot` y ejecutá:
   ```bash
   npm install
   npm start
   ```
5. La primera vez te va a mostrar un **código QR** en pantalla: escanealo desde el celular extra en **WhatsApp → Dispositivos vinculados → Vincular un dispositivo**.

> `config.json` y `auth_info/` están en `.gitignore` para que nunca se suban tus números ni tu sesión a GitHub.
