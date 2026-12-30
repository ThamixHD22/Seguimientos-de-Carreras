# Bot de WhatsApp Unificado

Este bot mantiene **una sola sesión de WhatsApp (Baileys)** corriendo en Termux o PC y agrupa 4 módulos independientes en `modules/`:

1. **`modules/seguimientos.js`**: Lee Firebase (`salas/gustavo-flor`) y envía notitas de apoyo, recordatorios de la app, avisos de instantáneas y resumen diario.
2. **`modules/recordatorios.js`**: Recordatorios personales por comandos de WhatsApp (`!rec`, `!recs`, `!borrar`).
3. **`modules/stockCasa.js`**: Consulta el Supabase de `Stock-Casa` para mostrar la lista de compras (`!compras`, `!faltantes`, `!stock <producto>`).
4. **`modules/impresora.js`**: Recibe un PDF por WhatsApp y lo imprime en tu **HP Ink Tank Wireless 410 series** (`!impresora` para diagnosticar).

---

## Comandos disponibles por WhatsApp

- `!ayuda` — Muestra la lista de comandos.
- `!rec en 30m sacar el agua` — Recordatorio relativo (`m`, `h`, `d`).
- `!rec 18:30 llamar al médico` — Hoy a esa hora (o mañana si ya pasó).
- `!rec hoy 21:00 estudiar` / `!rec mañana 09:00 pagar la luz`
- `!rec 15/01 10:00 turno dentista`
- `!recs` — Ver recordatorios pendientes.
- `!borrar 1` — Borrar el recordatorio #1.
- `!compras` o `!faltantes` — Lista de mercadería que falta comprar en **StockCasa**.
- `!stock arroz` — Consultar stock de un producto puntual.
- `!contraseña` — Activar/desactivar el reenvío automático de códigos detectados en grupos/canales (los manda x2 en texto limpio).
- `!impresora` — Ver estado y formatos aceptados por la HP 410.
- `!bateria`, `!foto`, `!foto frontal` — Ver batería o sacar foto con la cámara del teléfono (requiere `termux-api` + app **Termux:API**).
- `!decir <texto>`, `!volumen <0-15>`, `!parar`, o **enviar un audio / nota de voz** — Habla o reproduce audio por el parlante del teléfono.
- **Enviar un archivo (PDF, Word `.doc`/`.docx`, Excel `.xls`/`.xlsx`)** — Se descarga y se imprime directo (Word y Excel requieren LibreOffice en Termux: `pkg install x11-repo && pkg install libreoffice`).

---

## Configuración (`config.json`)

Copiá `config.example.json` a `config.json` (o agregá las secciones nuevas a tu `config.json` actual):

- **`allowedNumbers`**: Lista de números habilitados para mandar comandos o PDFs (ej. `["5493794000000"]`).
- **`stockCasa`**: Ya viene con la URL y clave pública de `Stock-Casa`. Si tu base tiene RLS activado, completá `email` y `password` con tu usuario de StockCasa.
- **`printer`**:
  - `ip`: IP local de tu HP Ink Tank Wireless 410 (podés verla imprimiendo la hoja de información de red desde la impresora o en el router).
  - `mode`: `"ipp"` (directo por red sin instalar nada) o `"cups"` (recomendado en Termux si la HP 410 no acepta PDF directo por IPP).
  - `requireCommandToPrint`: `false` imprime cualquier PDF que envíes; `true` exige escribir `imprimir` en el comentario del archivo.

### Si la HP 410 pide `mode: "cups"` en Termux
Algunas HP Inkjet solo aceptan formatos raster (PWG/URF) por IPP y rechazan PDF directo. En ese caso, en Termux:

```bash
pkg update && pkg install cups
cupsd
lpadmin -p hp410 -E -v ipp://TU_IP_IMPRESORA/ipp/print -m everywhere
```

Y en `config.json` ponés `"mode": "cups"` y `"cupsPrinter": "hp410"`.

---

## Ejecución

```bash
npm install
npm start
```

> `config.json`, `auth_info/`, `sent_state.json`, `reminders.json` y `tmp_prints/` están en `.gitignore` para no subir datos personales a GitHub.
