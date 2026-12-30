# Bot de WhatsApp Unificado

Este bot mantiene **una sola sesión de WhatsApp (Baileys)** corriendo en Termux o PC y agrupa los módulos independientes en `modules/`:

1. **`modules/seguimientos.js`**: Lee Firebase (`salas/gustavo-flor`) y envía notitas de apoyo, recordatorios de la app, avisos de instantáneas y resumen diario.
2. **`modules/recordatorios.js`**: Recordatorios personales por comandos de WhatsApp (`!rec`, `!recs`, `!borrar`).
3. **`modules/stockCasa.js`**: Consulta el Supabase de `Stock-Casa` para mostrar la lista de compras (`!compras`, `!faltantes`, `!stock <producto>`).
4. **`modules/codigos.js`**: Detecta códigos alfanuméricos en grupos/canales y los reenvía x2 a los chats con `!contraseña` activado.
5. **`modules/telefono.js`**: Hace hablar al teléfono con `!decir <texto>` (requiere `termux-api` + app **Termux:API**).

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
- `!decir <texto>` — Hace hablar al teléfono por el parlante.

---

## Ejecución

```bash
npm install
npm start
```

> `config.json`, `auth_info/`, `sent_state.json`, `reminders.json` y `codigos_state.json` están en `.gitignore` para no subir datos personales a GitHub.
