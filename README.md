# Gustavo & Flor · Seguimiento de Carreras

Página estática en **modo oscuro** (con **tema rosa suave** al abrir el perfil de Flor) hosteada en **GitHub Pages** para llevar el seguimiento de dos carreras en **Corrientes, Argentina**:

- **Gustavo:** Licenciatura en Sistemas de Información — *FaCENA · UNNE* (Plan 2025, 31 materias, 3.488 hs + título intermedio *Analista Programador Universitario*).
- **Flor:** Tecnicatura Superior en Higiene y Seguridad en el Trabajo — *ISFT "Islas Malvinas" · UOCRA* (30 materias, orientación en la Industria de la Construcción).

**Sitio publicado:** https://thamixhd22.github.io/Seguimientos-de-Carreras/

### Funciones
- **Perfiles independientes y vista compartida:** cambiá rápido entre **Gustavo**, **Flor** (con paleta rosada) o **Juntos**.
- **Plan de estudios interactivo:** materias por año y cuatrimestre, estados (`Pendiente`, `Cursando`, `Regular`, `Promocionada`, `Aprobada`), carga horaria, notas y registro de intentos/aplazos.
- **Correlativas automáticas:** podés vincular las correlativas desde *Editar* en cada materia para ver qué se te habilita.
- **Porcentaje y estadísticas:** avance por materias y por horas (UNNE), promedio con y sin aplazos, y barras de progreso por año.
- **Mesas de examen:** llamados, fecha y hora, cierre de inscripción con alertas, aula/modalidad, cuenta regresiva y actualización automática de la materia al cargar nota.
- **Guardado automático + backup:** todo se guarda en `localStorage` y podés **Exportar / Importar JSON** desde *Respaldo y ajustes*.

---

## Cómo subirla a GitHub Pages (en 2 minutos)

1. Creá un repositorio nuevo en GitHub (por ejemplo: `nuestras-carreras`), en modo **Public**.
2. Subí todos los archivos de esta carpeta (`index.html`, `styles.css`, `app.js`, `manifest.json`, `icon.svg` y `data/planes.json`):
   ```bash
   git init
   git add .
   git commit -m "Primera versión de Nuestras Carreras"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/nuestras-carreras.git
   git push -u origin main
   ```
3. En GitHub, andá a **Settings → Pages**.
4. En *Build and deployment*, elegí:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
5. Guardá y en ~1 minuto tu página va a estar online en:
   `https://TU-USUARIO.github.io/nuestras-carreras/`

---

## Cómo cargar tus datos reales y los de tu novia

Tenés dos formas igual de fáciles:

1. **Desde la propia página (más cómodo):**
   - Cargá nombres, carreras, materias y mesas desde la interfaz.
   - Andá a **Ajustes → Exportar respaldo JSON** para guardar una copia.
   - Si querés que esos datos sean los que se carguen por defecto para cualquier dispositivo nuevo, reemplazá `data/planes.json` en el repo por ese archivo descargado y hacé `git push`.
2. **Editando `data/planes.json` directamente:**
   - Respetá la estructura de `profiles` (`subjects` con `id`, `name`, `year`, `term`, `credits`, `status`, `grade`, `attempts`, `correlativas`) y `exams`.

> **Tip para el celular:** abrí el link de GitHub Pages desde Chrome (Android) o Safari (iOS) y elegí **"Agregar a la pantalla de inicio"** para usarla como app.

## Sincronización en vivo entre dispositivos (Firebase)

Desde **Respaldo y ajustes → Sincronización en vivo entre dispositivos** podés conectar una base gratuita de **Firebase Realtime Database** (solo pegando la URL de la base y un código de sala) para que todo lo que actualices en un dispositivo se vea al instante en el otro. También podés copiar un enlace de conexión directa para abrirlo en el otro celular sin configurar nada manualmente.

> Como GitHub Pages gratuito usa repositorios públicos, no subas información sensible (DNI, contraseñas ni datos privados).
