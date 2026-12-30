(() => {
  "use strict";

  const STORAGE_KEY = "nuestras_carreras_v3";
  const THEME_KEY = "nuestras_carreras_theme_v2";
  const SYNC_KEY = "nuestras_carreras_sync_v1";
  const DEFAULT_SYNC = {
    dbUrl: "https://seguimiento-carreras-default-rtdb.firebaseio.com",
    room: "gustavo-flor",
  };
  const CLIENT_ID = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

  const STATUS_LABELS = {
    pendiente: "Pendiente",
    cursando: "Cursando",
    regular: "Regular",
    promocionada: "Promocionada",
    aprobada: "Aprobada",
  };

  const EXAM_STATUS_LABELS = {
    pendiente: "Por definir",
    anotado: "Anotado/a",
    rendida: "Rendida",
    ausente: "Ausente / Baja",
  };

  const MONTHS_ES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

  const DEFAULT_DATA = {
    version: 2,
    updatedAt: "2026-12-29",
    location: "Corrientes, Argentina",
    profiles: [
      {
        id: "gustavo",
        name: "Gustavo",
        shortLabel: "Gustavo",
        theme: "gustavo",
        career: "Licenciatura en Sistemas de Información",
        university: "FaCENA · UNNE · Corrientes",
        planYear: "2009/2010",
        accent: "#111315",
        passGrade: 6,
        unitLabel: "hs",
        extraRequirement: "Título intermedio: Analista Programador Universitario (17 materias + Inglés)",
        subjects: [
          { id: "unne-1", name: "Algoritmos y Estructuras de Datos I", year: 1, term: 1, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-2", name: "Álgebra", year: 1, term: 1, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-3", name: "Algoritmos y Estructuras de Datos II", year: 1, term: 2, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-4", name: "Lógica y Matemática Computacional", year: 1, term: 2, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-5", name: "Sistemas y Organizaciones", year: 1, term: 2, credits: 96, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-6", name: "Paradigmas y Lenguajes", year: 2, term: 1, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-7", name: "Arquitectura y Organización de Computadoras", year: 2, term: 1, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-8", name: "Cálculo Diferencial e Integral", year: 2, term: 1, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-9", name: "Programación Orientada a Objetos", year: 2, term: 2, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-10", name: "Sistemas Operativos", year: 2, term: 2, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-11", name: "Administración y Gestión de Organizaciones", year: 2, term: 2, credits: 96, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-12", name: "Taller de Programación I", year: 3, term: 1, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-13", name: "Comunicación de Datos", year: 3, term: 1, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-14", name: "Ingeniería de Software I", year: 3, term: 1, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-15", name: "Taller de Programación II", year: 3, term: 2, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-16", name: "Probabilidad y Estadística", year: 3, term: 2, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-17", name: "Base de Datos I", year: 3, term: 2, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "Cierra título intermedio (Analista Programador Univ.)" },
          { id: "unne-18", name: "Ingeniería de Software II", year: 4, term: 1, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-19", name: "Economía Aplicada", year: 4, term: 1, credits: 96, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-20", name: "Teoría de la Computación", year: 4, term: 1, credits: 96, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-21", name: "Redes de Datos", year: 4, term: 2, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-22", name: "Base de Datos II", year: 4, term: 2, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-23", name: "Métodos Computacionales", year: 4, term: 2, credits: 96, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-24", name: "Auditoría y Seguridad Informática", year: 5, term: 1, credits: 96, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-25", name: "Optativa I", year: 5, term: 1, credits: 64, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-26", name: "Optativa II", year: 5, term: 2, credits: 64, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "unne-27", name: "Proyecto Final de Carrera", year: 5, term: 0, credits: 128, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "Anual" },
        ],
      },
      {
        id: "flor",
        name: "Flor",
        shortLabel: "Flor",
        theme: "flor",
        career: "Tec. Sup. en Higiene y Seguridad en el Trabajo",
        university: "ISFT \"Islas Malvinas\" · UOCRA · Corrientes",
        planYear: "Oficial",
        accent: "#1B4332",
        passGrade: 4,
        unitLabel: "",
        extraRequirement: "Orientación en la Industria de la Construcción",
        subjects: [
          { id: "im-1", name: "Dibujo Técnico", year: 1, term: 1, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-2", name: "Introducción a la Gestión", year: 1, term: 1, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-3", name: "Introducción a la Legislación", year: 1, term: 1, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-4", name: "Lenguaje y Comunicación", year: 1, term: 1, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-5", name: "Organización de la Seguridad", year: 1, term: 1, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-6", name: "Física Aplicada al Trabajo", year: 1, term: 2, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-7", name: "Introducción a la Construcción", year: 1, term: 2, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-8", name: "Química Aplicada a los Ambientes de Trabajo", year: 1, term: 2, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-9", name: "Tecnología Informática", year: 1, term: 2, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-10", name: "Higiene y Seguridad I", year: 1, term: 0, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "Anual" },
          { id: "im-11", name: "Administración del Personal", year: 2, term: 1, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-12", name: "Dibujo Técnico Asistido por Computadora", year: 2, term: 1, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-13", name: "Inglés Técnico", year: 2, term: 1, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-14", name: "Organización y Normativa", year: 2, term: 1, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-15", name: "Seguridad Social", year: 2, term: 1, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-16", name: "Aspectos Higiénicos y Ambientales", year: 2, term: 2, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-17", name: "Medicina Laboral y Primeros Auxilios", year: 2, term: 2, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-18", name: "Práctica Profesional I", year: 2, term: 2, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-19", name: "Prevención en Instalaciones Especiales", year: 2, term: 2, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-20", name: "Servicios de Infraestructura", year: 2, term: 2, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-21", name: "Higiene y Seguridad II", year: 2, term: 0, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "Anual" },
          { id: "im-22", name: "Acciones Seguras en el Trabajo", year: 3, term: 1, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-23", name: "Aspectos Preventivos", year: 3, term: 1, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-24", name: "Lenguaje y Comunicación Técnica", year: 3, term: 1, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-25", name: "Prevención contra Incendios", year: 3, term: 1, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-26", name: "Dinámica Interpersonal", year: 3, term: 2, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-27", name: "Ética y Deontología Profesional", year: 3, term: 2, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-28", name: "Legislación Laboral", year: 3, term: 2, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-29", name: "Proyecto Final", year: 3, term: 2, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "" },
          { id: "im-30", name: "Práctica Profesional II", year: 3, term: 0, credits: 0, status: "pendiente", grade: null, attempts: [], correlativas: [], note: "Anual" },
        ],
      },
    ],
    exams: [],
    reminders: [],
    schedules: [],
    loveNotes: [],
    stories: [],
    streakLog: {},
    streakPet: { species: "cat", name: "Mishi" },
  };

  const STORY_TTL_MS = 24 * 60 * 60 * 1000;
  let pendingStoryDataUrl = "";
  let activeStoryQueue = [];
  let activeStoryIndex = 0;

  const DAYS_ES = {
    1: "Lunes",
    2: "Martes",
    3: "Miércoles",
    4: "Jueves",
    5: "Viernes",
    6: "Sábado",
  };

  let state = {
    data: null,
    selectedProfile: "gustavo",
    activeView: "resumen",
    planSearch: "",
    planFilter: "todas",
    examFilter: "proximas",
    reminderFilter: "pendientes",
    lastSaved: null,
  };

  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const uid = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const isApproved = (status) => status === "aprobada" || status === "promocionada";
  const isRegularOrBetter = (status) => isApproved(status) || status === "regular";

  const parseDateLocal = (iso) => {
    if (!iso) return null;
    const [y, m, d] = iso.split("-").map(Number);
    return y && m && d ? new Date(y, m - 1, d) : null;
  };

  const todayLocal = () => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  };

  const daysUntil = (iso) => {
    const target = parseDateLocal(iso);
    if (!target) return null;
    return Math.round((target.getTime() - todayLocal().getTime()) / 86400000);
  };

  const formatCountdown = (days) => {
    if (days === null) return "";
    if (days === 0) return "Hoy";
    if (days === 1) return "Mañana";
    if (days > 1) return `En ${days} días`;
    if (days === -1) return "Ayer";
    return `Hace ${Math.abs(days)} días`;
  };

  const formatShortDate = (iso) => {
    const d = parseDateLocal(iso);
    return d ? `${d.getDate()} ${MONTHS_ES[d.getMonth()]} ${d.getFullYear()}` : "—";
  };

  const getProfile = (id) => state.data.profiles.find((p) => p.id === id);
  const getSubject = (profile, subjectId) => (profile ? profile.subjects.find((s) => s.id === subjectId) : null);

  const toast = (msg) => {
    const wrap = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 2400);
  };

  const saveData = (silent = false) => {
    state.data.updatedAt = new Date().toISOString().slice(0, 10);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    state.lastSaved = new Date();
    updateSavedLabel();
    schedulePush();
    if (!silent) toast("Cambios guardados");
  };

  /* -------------------- Sincronización en vivo (Firebase RTDB) -------------------- */
  const syncState = {
    status: "local", // local | connecting | connected | error
    eventSource: null,
    pushTimer: null,
    reconnectTimer: null,
    lastPushedAt: 0,
    lastAppliedAt: 0,
    hasInitialSync: false,
  };

  const normalizeDbUrl = (raw) => {
    let url = String(raw || "").trim();
    if (!url) return "";
    if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
    url = url.replace(/\/+$/, "");
    try {
      const parsed = new URL(url);
      return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, "");
    } catch {
      return "";
    }
  };

  const normalizeRoom = (raw) => {
    const clean = String(raw || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return clean || "gustavo-flor";
  };

  const getSyncConfig = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(SYNC_KEY) || "null");
      if (saved && saved.dbUrl) {
        return {
          dbUrl: normalizeDbUrl(saved.dbUrl),
          room: normalizeRoom(saved.room || DEFAULT_SYNC.room),
        };
      }
    } catch {
      // Ignore malformed sync config
    }
    return {
      dbUrl: normalizeDbUrl(DEFAULT_SYNC.dbUrl),
      room: normalizeRoom(DEFAULT_SYNC.room),
    };
  };

  const saveSyncConfig = (cfg) => {
    const normalized = {
      dbUrl: normalizeDbUrl(cfg.dbUrl),
      room: normalizeRoom(cfg.room),
    };
    if (!normalized.dbUrl) {
      localStorage.removeItem(SYNC_KEY);
    } else {
      localStorage.setItem(SYNC_KEY, JSON.stringify(normalized));
    }
    return normalized;
  };

  const getSyncEndpoint = () => {
    const cfg = getSyncConfig();
    if (!cfg.dbUrl) return "";
    return `${cfg.dbUrl}/salas/${encodeURIComponent(cfg.room)}.json`;
  };

  const updateSyncBadge = (status = syncState.status) => {
    syncState.status = status;
    const btn = document.getElementById("syncStatusBtn");
    const txt = document.getElementById("syncStatusText");
    if (!btn || !txt) return;
    btn.classList.remove("is-local", "is-connecting", "is-connected", "is-error");
    if (status === "connected") {
      btn.classList.add("is-connected");
      txt.textContent = "En vivo";
    } else if (status === "connecting") {
      btn.classList.add("is-connecting");
      txt.textContent = "Conectando...";
    } else if (status === "error") {
      btn.classList.add("is-error");
      txt.textContent = "Sin conexión";
    } else {
      btn.classList.add("is-local");
      txt.textContent = "Local";
    }
  };

  const PET_SPECIES = {
    cat: { label: "Gatito", defaultName: "Mishi" },
    dog: { label: "Perrito", defaultName: "Toby" },
    fox: { label: "Zorrito", defaultName: "Kitsune" },
    panda: { label: "Pandita", defaultName: "Bambú" },
  };

  const normalizeStreakPet = (raw) => {
    const species = raw && PET_SPECIES[raw.species] ? raw.species : "cat";
    const name = raw && typeof raw.name === "string" && raw.name.trim() ? raw.name.trim().slice(0, 24) : PET_SPECIES[species].defaultName;
    return { species, name };
  };

  const migrateGustavoAccent = (data) => {
    if (!data || !Array.isArray(data.profiles)) return false;
    const g = data.profiles.find((p) => p.id === "gustavo");
    if (!g) return false;
    const oldAccents = new Set(["#2ba5a8", "#1e7f82"]);
    if (!g.accent || oldAccents.has(String(g.accent).trim().toLowerCase())) {
      g.accent = "#111315";
      return true;
    }
    return false;
  };

  const getProfileVisualAccent = (profile) => {
    if (!profile) return "#111315";
    const isFlor = profile.theme === "flor" || profile.id === "flor";
    if (isFlor) return profile.accent || "#1B4332";
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    return isDark ? "#e5e7eb" : "#111315";
  };

  const normalizeStateData = (raw) => {
    if (!raw || !Array.isArray(raw.profiles)) return null;
    return {
      ...raw,
      exams: Array.isArray(raw.exams) ? raw.exams : [],
      reminders: Array.isArray(raw.reminders) ? raw.reminders : [],
      schedules: Array.isArray(raw.schedules) ? raw.schedules : [],
      loveNotes: Array.isArray(raw.loveNotes) ? raw.loveNotes : [],
      stories: pruneExpiredStories(Array.isArray(raw.stories) ? raw.stories : []),
      streakLog: raw.streakLog && typeof raw.streakLog === "object" ? raw.streakLog : {},
      streakPet: normalizeStreakPet(raw.streakPet),
      profiles: raw.profiles.map((p) => ({
        ...p,
        subjects: Array.isArray(p.subjects)
          ? p.subjects.map((s) => ({
              ...s,
              grade: s.grade === undefined ? null : s.grade,
              attempts: Array.isArray(s.attempts) ? s.attempts : [],
              correlativas: Array.isArray(s.correlativas) ? s.correlativas : [],
              note: s.note || "",
            }))
          : [],
      })),
    };
  };

  const migrateGustavoPlan2009 = (data) => {
    if (!data || !Array.isArray(data.profiles)) return false;
    const g = data.profiles.find((p) => p.id === "gustavo");
    if (!g || g.planYear !== "2025") return false;
    const prevByName = new Map();
    (g.subjects || []).forEach((s) => {
      const key = String(s.name || "").trim().toLowerCase();
      if (key) prevByName.set(key, s);
    });
    const aliases = {
      "bases de datos i": "base de datos i",
      "bases de datos ii": "base de datos ii",
      "comunicaciones de datos": "comunicación de datos",
      "programación web": "taller de programación i",
      "programación avanzada": "taller de programación ii",
      "proyecto integrador de carrera": "proyecto final de carrera",
    };
    g.subjects = structuredClone(DEFAULT_DATA.profiles[0].subjects).map((sub) => {
      const key = sub.name.toLowerCase();
      let old = prevByName.get(key);
      if (!old) {
        for (const [oldName, newName] of Object.entries(aliases)) {
          if (newName === key && prevByName.has(oldName)) {
            old = prevByName.get(oldName);
            break;
          }
        }
      }
      if (old && (old.status !== "pendiente" || old.grade !== null || (old.attempts && old.attempts.length) || old.note)) {
        return {
          ...sub,
          status: old.status || "pendiente",
          grade: old.grade ?? null,
          attempts: Array.isArray(old.attempts) ? old.attempts : [],
          note: old.note || sub.note || "",
        };
      }
      return sub;
    });
    g.planYear = "2009/2010";
    return true;
  };

  const applyRemotePayload = (remotePayload, notify = false) => {
    const normalized = normalizeStateData(remotePayload && remotePayload.data);
    if (!normalized) {
      return false;
    }
    if (remotePayload.clientId === CLIENT_ID && remotePayload.updatedAtMs === syncState.lastPushedAt) {
      return false;
    }
    if (syncState.lastAppliedAt && remotePayload.updatedAtMs && remotePayload.updatedAtMs < syncState.lastAppliedAt) {
      return false;
    }
    const migrated = migrateGustavoPlan2009(normalized) || migrateGustavoAccent(normalized);
    state.data = normalized;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    state.lastSaved = new Date();
    syncState.lastAppliedAt = remotePayload.updatedAtMs || Date.now();
    if (state.selectedProfile !== "juntos" && !getProfile(state.selectedProfile)) {
      state.selectedProfile = state.data.profiles[0].id;
    }
    render();
    if (migrated) schedulePush();
    if (notify && remotePayload.clientId !== CLIENT_ID) {
      toast("Actualizado desde otro dispositivo");
    }
    return true;
  };

  const pushToRemote = async (silent = true) => {
    const endpoint = getSyncEndpoint();
    if (!endpoint) return false;
    const now = Date.now();
    const payload = {
      data: state.data,
      updatedAtMs: now,
      clientId: CLIENT_ID,
    };
    try {
      syncState.lastPushedAt = now;
      syncState.lastAppliedAt = now;
      const res = await fetch(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      updateSyncBadge("connected");
      if (!silent) toast("Sincronizado con la nube");
      return true;
    } catch {
      updateSyncBadge("error");
      if (!silent) toast("No se pudo subir a Firebase. Revisá la URL y las reglas.");
      return false;
    }
  };

  const schedulePush = () => {
    if (!getSyncEndpoint()) return;
    clearTimeout(syncState.pushTimer);
    syncState.pushTimer = setTimeout(() => {
      pushToRemote(true);
    }, 250);
  };

  const pullFromRemote = async (notify = false) => {
    const endpoint = getSyncEndpoint();
    if (!endpoint) return false;
    try {
      const res = await fetch(endpoint, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const remotePayload = await res.json();
      updateSyncBadge("connected");
      if (remotePayload === null) {
        await pushToRemote(true);
        return true;
      }
      applyRemotePayload(remotePayload, notify);
      return true;
    } catch {
      updateSyncBadge("error");
      return false;
    }
  };

  const disconnectSync = () => {
    clearTimeout(syncState.reconnectTimer);
    clearTimeout(syncState.pushTimer);
    if (syncState.eventSource) {
      syncState.eventSource.close();
      syncState.eventSource = null;
    }
    syncState.hasInitialSync = false;
    updateSyncBadge("local");
  };

  const connectSync = () => {
    disconnectSync();
    const endpoint = getSyncEndpoint();
    if (!endpoint) {
      updateSyncBadge("local");
      return;
    }
    updateSyncBadge("connecting");
    try {
      const es = new EventSource(endpoint);
      syncState.eventSource = es;

      es.onopen = () => {
        updateSyncBadge("connected");
      };

      es.addEventListener("put", (event) => {
        try {
          const msg = JSON.parse(event.data);
          updateSyncBadge("connected");
          if (msg.path === "/") {
            if (msg.data === null) {
              pushToRemote(true);
            } else {
              applyRemotePayload(msg.data, syncState.hasInitialSync);
            }
            syncState.hasInitialSync = true;
          } else {
            pullFromRemote(syncState.hasInitialSync);
            syncState.hasInitialSync = true;
          }
        } catch {
          // Ignore malformed SSE payload
        }
      });

      es.addEventListener("patch", () => {
        pullFromRemote(syncState.hasInitialSync);
        syncState.hasInitialSync = true;
      });

      es.onerror = () => {
        updateSyncBadge("error");
        if (es.readyState === EventSource.CLOSED) {
          clearTimeout(syncState.reconnectTimer);
          syncState.reconnectTimer = setTimeout(() => {
            connectSync();
          }, 5000);
        }
      };
    } catch {
      updateSyncBadge("error");
    }
  };

  const applySyncFromUrl = () => {
    const params = new URLSearchParams(window.location.search);
    const fb = params.get("fb");
    if (!fb) return;
    const sala = params.get("sala") || DEFAULT_SYNC.room;
    const saved = saveSyncConfig({ dbUrl: fb, room: sala });
    if (saved.dbUrl) {
      const cleanUrl = `${window.location.pathname}${window.location.hash}`;
      window.history.replaceState({}, "", cleanUrl);
      toast("Sincronización conectada desde el enlace");
    }
  };

  const buildShareUrl = () => {
    const cfg = getSyncConfig();
    if (!cfg.dbUrl) return "";
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("fb", cfg.dbUrl);
    url.searchParams.set("sala", cfg.room);
    return url.toString();
  };

  const updateSavedLabel = () => {
    const el = document.getElementById("lastSavedLabel");
    if (!el) return;
    if (!state.lastSaved) {
      el.textContent = `Corrientes · Actualizado ${state.data.updatedAt || "hoy"}`;
      return;
    }
    const hh = String(state.lastSaved.getHours()).padStart(2, "0");
    const mm = String(state.lastSaved.getMinutes()).padStart(2, "0");
    el.textContent = `Corrientes · Guardado ${hh}:${mm}`;
  };

  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  };

  const applyAccent = () => {
    const root = document.documentElement;
    const isLight = root.getAttribute("data-theme") === "light";
    if (state.selectedProfile === "juntos") {
      root.setAttribute("data-profile-theme", "juntos");
      root.style.setProperty("--accent", isLight ? "#111315" : "#e5e7eb");
      root.style.setProperty("--accent-contrast", isLight ? "#ffffff" : "#090a0c");
    } else {
      const p = getProfile(state.selectedProfile);
      const isFlor = p?.theme === "flor" || p?.id === "flor";
      root.setAttribute("data-profile-theme", isFlor ? "flor" : "gustavo");
      if (isFlor) {
        root.style.setProperty("--accent", p.accent || "#1b4332");
        root.style.setProperty("--accent-contrast", "#ffffff");
      } else {
        root.style.setProperty("--accent", isLight ? "#111315" : "#f1f3f5");
        root.style.setProperty("--accent-contrast", isLight ? "#ffffff" : "#090a0c");
      }
    }
  };

  const computeStats = (profile) => {
    const subjects = profile.subjects || [];
    const total = subjects.length;
    const approved = subjects.filter((s) => isApproved(s.status));
    const regular = subjects.filter((s) => s.status === "regular");
    const cursando = subjects.filter((s) => s.status === "cursando");

    const pctApproved = total ? (approved.length / total) * 100 : 0;
    const pctRegular = total ? ((approved.length + regular.length) / total) * 100 : 0;

    const totalCredits = subjects.reduce((sum, s) => sum + (Number(s.credits) || 0), 0);
    const approvedCredits = approved.reduce((sum, s) => sum + (Number(s.credits) || 0), 0);
    const pctCredits = totalCredits ? (approvedCredits / totalCredits) * 100 : 0;
    const unitLabel = profile.unitLabel !== undefined ? profile.unitLabel : "créd.";

    const passGrades = approved.map((s) => Number(s.grade)).filter((n) => !Number.isNaN(n) && n > 0);
    const avgNoFail = passGrades.length ? passGrades.reduce((a, b) => a + b, 0) / passGrades.length : null;

    const allAttempts = [];
    for (const s of subjects) {
      if (Array.isArray(s.attempts) && s.attempts.length > 0) {
        for (const g of s.attempts) {
          const num = Number(g);
          if (!Number.isNaN(num) && num > 0) allAttempts.push(num);
        }
      } else if (isApproved(s.status) && s.grade !== null && s.grade !== "") {
        const num = Number(s.grade);
        if (!Number.isNaN(num) && num > 0) allAttempts.push(num);
      }
    }
    const avgWithFail = allAttempts.length ? allAttempts.reduce((a, b) => a + b, 0) / allAttempts.length : null;
    const failsCount = allAttempts.filter((g) => g < (Number(profile.passGrade) || 4)).length;

    const yearsMap = new Map();
    for (const s of subjects) {
      const y = Number(s.year) || 1;
      if (!yearsMap.has(y)) yearsMap.set(y, { year: y, total: 0, approved: 0 });
      const b = yearsMap.get(y);
      b.total += 1;
      if (isApproved(s.status)) b.approved += 1;
    }
    const byYear = Array.from(yearsMap.values()).sort((a, b) => a.year - b.year);

    const upcomingExams = state.data.exams
      .filter((e) => e.profileId === profile.id && e.status !== "rendida" && e.status !== "ausente")
      .filter((e) => {
        const d = daysUntil(e.examDate);
        return d === null || d >= -1;
      })
      .sort((a, b) => (a.examDate || "").localeCompare(b.examDate || ""));

    return {
      total,
      approvedCount: approved.length,
      regularCount: regular.length,
      cursandoCount: cursando.length,
      pctApproved,
      pctRegular,
      totalCredits,
      approvedCredits,
      pctCredits,
      unitLabel,
      avgNoFail,
      avgWithFail,
      failsCount,
      byYear,
      upcomingExams,
    };
  };

  const getCorrelativaState = (profile, subject) => {
    const reqs = Array.isArray(subject.correlativas) ? subject.correlativas : [];
    if (!reqs.length) return { ok: true, missingNames: [] };
    const missing = reqs
      .map((id) => getSubject(profile, id))
      .filter((s) => s && !isRegularOrBetter(s.status))
      .map((s) => s.name);
    return { ok: missing.length === 0, missingNames: missing };
  };

  const loadInitialData = async () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length >= 2) {
          state.data = parsed;
          return;
        }
      } catch {
        // Fallback to fetch/default
      }
    }
    try {
      const res = await fetch("./data/planes.json", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json && Array.isArray(json.profiles) && json.profiles.length >= 2) {
          state.data = json;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
          return;
        }
      }
    } catch {
      // Offline / file:// fallback
    }
    state.data = structuredClone(DEFAULT_DATA);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
  };

  const renderProfileSwitcher = () => {
    const el = document.getElementById("profileSwitcher");
    const items = [
      ...state.data.profiles.map((p) => ({
        id: p.id,
        label: p.name,
        color: getProfileVisualAccent(p),
        isFlor: p.theme === "flor" || p.id === "flor",
      })),
      { id: "juntos", label: "Juntos", color: null, isFlor: false },
    ];
    el.innerHTML = items
      .map(
        (it) => `
      <button type="button" class="profile-btn ${state.selectedProfile === it.id ? "is-active" : ""}" data-profile="${esc(it.id)}" role="tab" aria-selected="${state.selectedProfile === it.id}">
        ${it.color ? `<span class="profile-dot" style="background:${esc(it.color)}"></span>` : ""}
        <span>${it.isFlor ? `♥ ${esc(it.label)}` : esc(it.label)}</span>
      </button>`
      )
      .join("");
  };

  const renderPageHead = () => {
    const el = document.getElementById("pageHead");
    const isTogether = state.selectedProfile === "juntos";
    const profile = isTogether ? null : getProfile(state.selectedProfile);

    let title = "";
    let subtitle = "";
    let actions = "";

    if (state.activeView === "resumen") {
      if (isTogether) {
        title = "Gustavo & Flor · Resumen";
        subtitle = "Lic. en Sistemas (UNNE) y Higiene y Seguridad (ISFT Islas Malvinas · UOCRA) · Corrientes";
      } else {
        title = `Carrera de ${profile.name}`;
        subtitle = `${profile.career} · ${profile.university}${profile.planYear ? ` · Plan ${profile.planYear}` : ""}`;
      }
      actions = `
        <button type="button" class="btn btn-secondary" data-action="new-exam">+ Mesa</button>
        ${!isTogether ? `<button type="button" class="btn btn-primary" data-action="new-subject">+ Materia</button>` : ""}
      `;
    } else if (state.activeView === "plan") {
      title = isTogether ? "Planes de estudio" : `Plan de ${profile.name}`;
      subtitle = isTogether
        ? "Seleccioná un perfil arriba para ver y editar su plan de estudios."
        : `${profile.career} · ${profile.subjects.length} materias${profile.extraRequirement ? ` · ${profile.extraRequirement}` : ""}`;
      actions = `<button type="button" class="btn btn-primary" data-action="new-subject">+ Agregar materia</button>`;
    } else if (state.activeView === "mesas") {
      title = isTogether ? "Mesas de examen (ambos)" : `Mesas de ${profile.name}`;
      subtitle = "Llamados, cierre de inscripción, alertas y carga de notas.";
      actions = `<button type="button" class="btn btn-primary" data-action="new-exam">+ Agendar mesa</button>`;
    } else if (state.activeView === "recordatorios") {
      title = isTogether ? "Recordatorios (por separado)" : `Recordatorios de ${profile.name}`;
      subtitle = "Pendientes, entregas, trámites y avisos de cada uno.";
      actions = `<button type="button" class="btn btn-primary" data-action="new-reminder">+ Nuevo recordatorio</button>`;
    } else if (state.activeView === "horarios") {
      title = isTogether ? "Horarios de cursada" : `Horarios de ${profile.name}`;
      subtitle = "Grilla semanal de materias, días, horarios y aulas.";
      actions = `<button type="button" class="btn btn-primary" data-action="new-schedule">+ Agregar horario</button>`;
    } else {
      title = "Respaldo y ajustes";
      subtitle = "Editá los datos de cada perfil o descargá una copia JSON para subir a GitHub.";
    }

    el.innerHTML = `
      <div>
        <h1>${esc(title)}</h1>
        <p class="page-subtitle">${esc(subtitle)}</p>
      </div>
      ${actions ? `<div class="head-actions">${actions}</div>` : ""}
    `;
  };

  const renderProgressRing = (pctApproved, pctRegular, color) => {
    const r = 48;
    const c = 2 * Math.PI * r;
    const offsetApproved = c - (Math.min(100, pctApproved) / 100) * c;
    const offsetRegular = c - (Math.min(100, pctRegular) / 100) * c;
    return `
      <div class="ring-wrap" aria-label="Avance ${pctApproved.toFixed(1)}%">
        <svg class="ring-svg" viewBox="0 0 118 118">
          <circle class="ring-track" cx="59" cy="59" r="${r}" />
          <circle class="ring-fill-secondary" cx="59" cy="59" r="${r}" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offsetRegular.toFixed(2)}" />
          <circle class="ring-fill" cx="59" cy="59" r="${r}" style="stroke:${esc(color)}" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offsetApproved.toFixed(2)}" />
        </svg>
        <div class="ring-center">
          <span class="ring-pct">${Math.round(pctApproved)}%</span>
          <span class="ring-sub">aprobado</span>
        </div>
      </div>
    `;
  };

  const renderExamCard = (exam, showProfileBadge, compact = false) => {
    const profile = getProfile(exam.profileId);
    const subject = getSubject(profile, exam.subjectId);
    const d = parseDateLocal(exam.examDate);
    const diff = daysUntil(exam.examDate);
    const regDiff = exam.registrationClose ? daysUntil(exam.registrationClose) : null;
    const regUrgent = exam.status === "pendiente" && regDiff !== null && regDiff >= 0 && regDiff <= 5;
    const countdownText = formatCountdown(diff);
    const isSoon = diff !== null && diff >= 0 && diff <= 7 && exam.status !== "rendida" && exam.status !== "ausente";

    return `
      <article class="exam-item ${compact ? "is-compact" : ""}">
        <div class="exam-date-box">
          <span class="exam-day">${d ? d.getDate() : "—"}</span>
          <span class="exam-month">${d ? MONTHS_ES[d.getMonth()] : ""}</span>
        </div>
        <div class="exam-body">
          <div class="exam-subject">
            <span>${esc(subject ? subject.name : "Materia eliminada")}</span>
            ${showProfileBadge && profile ? `<span class="profile-chip"><span class="profile-dot" style="background:${esc(profile.accent)}"></span>${esc(profile.name)}</span>` : ""}
            ${exam.grade !== null && exam.grade !== "" ? `<span class="badge ${Number(exam.grade) >= (Number(profile?.passGrade) || 4) ? "badge-aprobada" : "badge-alert"}">Nota ${esc(exam.grade)}</span>` : ""}
          </div>
          <div class="exam-meta">
            ${exam.call ? `<span>${esc(exam.call)}</span>` : ""}
            ${exam.time ? `<span class="mono">${esc(exam.time)} hs</span>` : ""}
            ${exam.location ? `<span>${esc(exam.location)}</span>` : ""}
            ${exam.registrationClose ? `<span class="${regUrgent ? "countdown is-soon" : ""}">Insc. hasta ${esc(formatShortDate(exam.registrationClose))}</span>` : ""}
          </div>
          ${!compact && exam.notes ? `<div class="exam-meta" style="margin-top:5px;">${esc(exam.notes)}</div>` : ""}
        </div>
        <div class="exam-side">
          <span class="badge badge-${esc(exam.status)}">${esc(EXAM_STATUS_LABELS[exam.status] || exam.status)}</span>
          ${countdownText && exam.status !== "rendida" && exam.status !== "ausente" ? `<span class="countdown ${isSoon ? "is-soon" : ""}">${esc(countdownText)}</span>` : ""}
          ${!compact ? `<button type="button" class="btn btn-secondary btn-sm" data-edit-exam="${esc(exam.id)}">Editar</button>` : ""}
        </div>
      </article>
    `;
  };

  const pruneExpiredStories = (stories) => {
    const now = Date.now();
    return (Array.isArray(stories) ? stories : []).filter(
      (s) => s && s.imageData && s.createdAtMs && now - s.createdAtMs < STORY_TTL_MS
    );
  };

  const formatStoryRemaining = (createdAtMs) => {
    const leftMs = Math.max(0, STORY_TTL_MS - (Date.now() - createdAtMs));
    const hours = Math.floor(leftMs / 3600000);
    const mins = Math.floor((leftMs % 3600000) / 60000);
    return hours >= 1 ? `${hours}h` : `${Math.max(1, mins)}m`;
  };

  const compressImageToDataUrl = (file, maxDim = 1080, quality = 0.72) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = String(reader.result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const uploadStoryToDrive = async (story) => {
    const url = String(state.data.driveWebhookUrl || "").trim();
    if (!url || !story || !story.imageData) return;
    const author = getProfile(story.authorId);
    const stamp = new Date(story.createdAtMs).toISOString().replace(/[:.]/g, "-").slice(0, 19);
    const filename = `instantanea-${author ? author.id : "foto"}-${stamp}.jpg`;
    try {
      await fetch(url, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          filename,
          author: author ? author.name : story.authorId,
          caption: story.caption || "",
          imageData: story.imageData,
        }),
      });
    } catch {
      // No interrumpir la publicación si falla la subida a Drive
    }
  };

  const localIsoDate = (offsetDays = 0) => {
    const d = todayLocal();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const recordStreakUpload = (authorId) => {
    const today = localIsoDate(0);
    const log = state.data.streakLog && typeof state.data.streakLog === "object" ? state.data.streakLog : {};
    const list = Array.isArray(log[today]) ? log[today] : [];
    if (!list.includes(authorId)) list.push(authorId);
    log[today] = list;
    // Conservar últimos 90 días para mantener liviano Firebase
    const cutoff = localIsoDate(-90);
    Object.keys(log).forEach((k) => {
      if (k < cutoff) delete log[k];
    });
    state.data.streakLog = log;
  };

  const computeStreak = () => {
    const log = state.data.streakLog && typeof state.data.streakLog === "object" ? state.data.streakLog : {};
    const profileIds = state.data.profiles.map((p) => p.id);
    const isDayComplete = (iso) => {
      const list = Array.isArray(log[iso]) ? log[iso] : [];
      return profileIds.every((id) => list.includes(id));
    };

    const today = localIsoDate(0);
    const todayList = Array.isArray(log[today]) ? log[today] : [];
    const todayDone = isDayComplete(today);

    let count = 0;
    let offset = todayDone ? 0 : -1;
    while (offset > -90) {
      if (isDayComplete(localIsoDate(offset))) {
        count += 1;
        offset -= 1;
      } else {
        break;
      }
    }

    return { count, todayDone, todayList };
  };

  const getStreakStage = (count) => {
    if (count >= 14) return { id: "legend", label: "Legendario", mood: "Imparables juntos. Su mascota brilla con energía máxima." };
    if (count >= 7) return { id: "fire", label: "En llamas", mood: "Una semana o más sin soltar el ritmo. ¡Sigan así!" };
    if (count >= 3) return { id: "happy", label: "Muy feliz", mood: "La racha ya tomó forma y está disfrutando el estudio." };
    if (count >= 1) return { id: "awake", label: "Despertando", mood: "Buen comienzo. Suban una instantánea cada día para hacerla crecer." };
    return { id: "sleep", label: "Dormida", mood: "Suban ambos una instantánea hoy para despertar a su mascota." };
  };

  const renderPetSvg = (species, count, size = 22) => {
    const stage = getStreakStage(count);
    const isSleeping = stage.id === "sleep";
    const isHigh = stage.id === "fire" || stage.id === "legend";
    const palettes = {
      cat: { body: "#f3d5b5", ear: "#e7b98f", nose: "#e07a9a", blush: "#f59eb3" },
      dog: { body: "#e8c39e", ear: "#b07d56", nose: "#2d2420", blush: "#f4978e" },
      fox: { body: "#f28c52", ear: "#4a2c20", nose: "#1f1b18", blush: "#f9b49b" },
      panda: { body: "#f4f4f6", ear: "#23262d", nose: "#23262d", blush: "#f4a4b8" },
    };
    const pal = palettes[species] || palettes.cat;

    const ears =
      species === "dog"
        ? `<ellipse cx="14" cy="30" rx="6" ry="11" transform="rotate(14 14 30)" fill="${pal.ear}"/><ellipse cx="50" cy="30" rx="6" ry="11" transform="rotate(-14 50 30)" fill="${pal.ear}"/>`
        : species === "panda"
        ? `<circle cx="17" cy="18" r="7.5" fill="${pal.ear}"/><circle cx="47" cy="18" r="7.5" fill="${pal.ear}"/>`
        : `<polygon points="14,26 17,10 28,20" fill="${pal.body}" stroke="${pal.ear}" stroke-width="2" stroke-linejoin="round"/><polygon points="50,26 47,10 36,20" fill="${pal.body}" stroke="${pal.ear}" stroke-width="2" stroke-linejoin="round"/>`;

    const eyePatches =
      species === "panda"
        ? `<ellipse cx="24" cy="33" rx="5.5" ry="6.2" transform="rotate(-12 24 33)" fill="#23262d"/><ellipse cx="40" cy="33" rx="5.5" ry="6.2" transform="rotate(12 40 33)" fill="#23262d"/>`
        : "";

    const eyes = isSleeping
      ? `<path d="M20 33 Q24 36 28 33" fill="none" stroke="${species === "panda" ? "#ffffff" : "#22262e"}" stroke-width="2.2" stroke-linecap="round"/><path d="M36 33 Q40 36 44 33" fill="none" stroke="${species === "panda" ? "#ffffff" : "#22262e"}" stroke-width="2.2" stroke-linecap="round"/>`
      : `<circle cx="24" cy="33" r="3.1" fill="${species === "panda" ? "#ffffff" : "#1f2329"}"/><circle cx="40" cy="33" r="3.1" fill="${species === "panda" ? "#ffffff" : "#1f2329"}"/><circle cx="25" cy="32" r="1.1" fill="#ffffff"/><circle cx="41" cy="32" r="1.1" fill="#ffffff"/>`;

    const accessory = isHigh
      ? `<path d="M32 6 L34.2 11.2 L39.8 11.7 L35.5 15.3 L36.8 20.8 L32 17.8 L27.2 20.8 L28.5 15.3 L24.2 11.7 L29.8 11.2 Z" fill="#f59e0b" stroke="#fff7ed" stroke-width="1"/>`
      : stage.id === "happy"
      ? `<circle cx="49" cy="14" r="3" fill="#f59e0b" opacity="0.85"/>`
      : "";

    return `
      <svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
        ${ears}
        <circle cx="32" cy="36" r="19" fill="${pal.body}" stroke="rgba(17,19,21,0.14)" stroke-width="1.5"/>
        ${species === "fox" ? `<path d="M16 41 Q32 52 48 41 Q45 53 32 55 Q19 53 16 41 Z" fill="#fff6f0"/>` : ""}
        ${eyePatches}
        ${eyes}
        <ellipse cx="19" cy="39" rx="3.2" ry="1.8" fill="${pal.blush}" opacity="0.7"/>
        <ellipse cx="45" cy="39" rx="3.2" ry="1.8" fill="${pal.blush}" opacity="0.7"/>
        <ellipse cx="32" cy="38.5" rx="2.6" ry="1.9" fill="${pal.nose}"/>
        <path d="M29 42 Q32 45 35 42" fill="none" stroke="#2d2420" stroke-width="1.7" stroke-linecap="round"/>
        ${accessory}
      </svg>
    `;
  };

  const renderStreakHeader = () => {
    const btn = document.getElementById("streakHeaderBtn");
    const petEl = document.getElementById("streakHeaderPet");
    const countEl = document.getElementById("streakHeaderCount");
    if (!btn || !petEl || !countEl || !state.data) return;
    const streak = computeStreak();
    const pet = normalizeStreakPet(state.data.streakPet);
    petEl.innerHTML = renderPetSvg(pet.species, streak.count, 22);
    countEl.textContent = String(streak.count);
    btn.classList.toggle("is-done", streak.todayDone || streak.count > 0);
    btn.title = `${pet.name} · Racha de ${streak.count} día${streak.count === 1 ? "" : "s"}`;
  };

  const openStreakPetModal = () => {
    const modal = document.getElementById("streakPetModal");
    const body = document.getElementById("streakPetModalBody");
    if (!modal || !body) return;

    const streak = computeStreak();
    const pet = normalizeStreakPet(state.data.streakPet);
    const stage = getStreakStage(streak.count);

    const checksHtml = state.data.profiles
      .map((p) => {
        const ok = streak.todayList.includes(p.id);
        return `<span class="streak-check-pill ${ok ? "is-ok" : ""}">${ok ? "✓" : "○"} ${esc(p.name)} hoy</span>`;
      })
      .join("");

    const speciesHtml = Object.entries(PET_SPECIES)
      .map(
        ([key, info]) => `
        <button type="button" class="pet-species-btn ${pet.species === key ? "is-selected" : ""}" data-select-pet-species="${esc(key)}">
          ${renderPetSvg(key, Math.max(streak.count, 3), 42)}
          <span>${esc(info.label)}</span>
        </button>`
      )
      .join("");

    body.innerHTML = `
      <div class="streak-pet-stage">
        <span class="streak-pet-stage-badge">${esc(pet.name)} · ${esc(stage.label)}</span>
        <div class="streak-pet-avatar">${renderPetSvg(pet.species, streak.count, 96)}</div>
        <div class="streak-pet-days mono">${streak.count} día${streak.count === 1 ? "" : "s"} de racha</div>
        <p class="streak-pet-mood">${esc(stage.mood)}</p>
        <div class="streak-daily-checks">${checksHtml}</div>
      </div>
      <div class="field">
        <label for="streakPetNameInput">Nombre de la mascota</label>
        <input type="text" id="streakPetNameInput" maxlength="24" value="${esc(pet.name)}" placeholder="Ej: Mishi" />
      </div>
      <div class="field">
        <label>Elegir mascota</label>
        <input type="hidden" id="streakPetSpeciesInput" value="${esc(pet.species)}" />
        <div class="pet-species-grid">${speciesHtml}</div>
      </div>
    `;

    modal.showModal();
  };

  const renderStoriesBar = () => {
    const active = pruneExpiredStories(state.data.stories);
    if (Array.isArray(state.data.stories) && active.length !== state.data.stories.length) {
      state.data.stories = active;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    }

    const itemsHtml = state.data.profiles
      .map((author) => {
        const group = active.filter((s) => s.authorId === author.id);
        if (!group.length) return "";
        const latest = group[group.length - 1];
        const ringColor = getProfileVisualAccent(author);
        return `
          <button type="button" class="story-item" data-view-author-stories="${esc(author.id)}">
            <span class="story-ring" style="background:linear-gradient(135deg, ${esc(ringColor)}, #e06d94);">
              <img src="${esc(latest.imageData)}" alt="${esc(author.name)}" class="story-thumb" />
              ${group.length > 1 ? `<span class="story-count-pill">${group.length}</span>` : ""}
            </span>
            <span class="story-label">${esc(author.name)}</span>
            <span class="story-sub">${esc(formatStoryRemaining(latest.createdAtMs))}</span>
          </button>
        `;
      })
      .filter(Boolean)
      .join("");

    return `
      <section class="stories-bar">
        <div class="stories-bar-head">
          <h2 class="stories-bar-title">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
              <circle cx="12" cy="13" r="4"></circle>
            </svg>
            Instantáneas
          </h2>
          <span class="stories-ttl-pill">24 hs</span>
        </div>
        <div class="stories-strip">
          <button type="button" class="story-item" data-action="new-story">
            <span class="story-ring is-add">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14"></path>
              </svg>
            </span>
            <span class="story-label">Subir</span>
          </button>
          ${itemsHtml}
        </div>
      </section>
    `;
  };

  const renderLoveNotesBanner = (targetProfileId = null) => {
    const all = Array.isArray(state.data.loveNotes) ? state.data.loveNotes : [];
    const filtered = targetProfileId ? all.filter((n) => n.toProfileId === targetProfileId) : all;
    const recent = [...filtered].reverse().slice(0, 3);
    const targetProf = targetProfileId ? getProfile(targetProfileId) : null;
    const heading = targetProf ? `Notitas para ${targetProf.name}` : "Notitas de apoyo";

    const notesHtml = recent.length
      ? `<div class="love-notes-list">${recent
          .map((n) => {
            const fromP = getProfile(n.fromProfileId);
            const toP = getProfile(n.toProfileId);
            return `
              <div class="love-note-card">
                <div class="love-note-body">
                  <div class="love-note-text">${esc(n.message)}</div>
                  <div class="love-note-meta">
                    <span><strong>${esc(fromP ? fromP.name : "")}</strong> → <strong>${esc(toP ? toP.name : "")}</strong></span>
                    <span>·</span>
                    <span>${esc(formatShortDate(n.createdAt))}</span>
                  </div>
                </div>
                <button type="button" class="love-note-del" data-delete-lovenote="${esc(n.id)}" title="Borrar notita" aria-label="Borrar notita">×</button>
              </div>
            `;
          })
          .join("")}</div>`
      : `<div class="love-empty-hint">Todavía no hay notitas. Dejale un mensaje lindo para acompañar su día.</div>`;

    return `
      <section class="love-banner">
        <div class="love-banner-head">
          <h2 class="love-banner-title">
            <span class="love-banner-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </span>
            ${esc(heading)}
          </h2>
          <button type="button" class="btn btn-secondary btn-sm" data-action="new-lovenote">+ Dejar notita</button>
        </div>
        ${notesHtml}
      </section>
    `;
  };

  const renderResumen = () => {
    const container = document.getElementById("viewContainer");

    if (state.selectedProfile === "juntos") {
      const cards = state.data.profiles
        .map((profile) => {
          const st = computeStats(profile);
          const visualAccent = getProfileVisualAccent(profile);
          const hoursLine = st.totalCredits > 0 ? ` · ${st.unitLabel || "créd."}: <strong>${st.approvedCredits}/${st.totalCredits}</strong>` : "";
          return `
            <article class="card">
              <div class="card-head">
                <div>
                  <h2 class="card-title" style="display:flex;align-items:center;gap:8px;">
                    <span class="profile-dot" style="background:${esc(visualAccent)};width:10px;height:10px;"></span>
                    ${esc(profile.name)}
                  </h2>
                  <div class="kpi-meta">${esc(profile.career)} · ${esc(profile.university)}</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" data-profile="${esc(profile.id)}">Ver detalle</button>
              </div>
              <div class="hero-progress">
                ${renderProgressRing(st.pctApproved, st.pctRegular, visualAccent)}
                <div class="progress-bars">
                  <div class="bar-row">
                    <div class="bar-meta"><span>Aprobadas</span><strong class="mono">${st.approvedCount}/${st.total} (${st.pctApproved.toFixed(1)}%)</strong></div>
                    <div class="bar-track"><div class="bar-fill" style="width:${st.pctApproved}%;background:${esc(visualAccent)}"></div></div>
                  </div>
                  <div class="bar-row">
                    <div class="bar-meta"><span>Regular + Aprob.</span><strong class="mono">${st.approvedCount + st.regularCount}/${st.total} (${st.pctRegular.toFixed(1)}%)</strong></div>
                    <div class="bar-track"><div class="bar-fill is-warn" style="width:${st.pctRegular}%"></div></div>
                  </div>
                  <div class="kpi-meta mono">
                    Promedio s/aplazos: <strong>${st.avgNoFail !== null ? st.avgNoFail.toFixed(2) : "—"}</strong>${hoursLine}
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      const allUpcoming = state.data.exams
        .filter((e) => e.status !== "rendida" && e.status !== "ausente")
        .filter((e) => {
          const d = daysUntil(e.examDate);
          return d === null || d >= -1;
        })
        .sort((a, b) => (a.examDate || "").localeCompare(b.examDate || ""))
        .slice(0, 6);

      container.innerHTML = `
        ${renderStoriesBar()}
        ${renderLoveNotesBanner(null)}
        <div class="together-grid">${cards}</div>
        <article class="card">
          <div class="card-head">
            <h2 class="card-title">Próximas mesas de ambos</h2>
            <button type="button" class="btn btn-secondary btn-sm" data-goto-view="mesas">Ver todas</button>
          </div>
          ${
            allUpcoming.length
              ? `<div class="exam-list">${allUpcoming.map((e) => renderExamCard(e, true, true)).join("")}</div>`
              : `<div class="empty-state"><p>Todavía no cargaron mesas próximas. ¡Agenden la primera fecha!</p><button type="button" class="btn btn-primary btn-sm" data-action="new-exam">+ Agendar mesa</button></div>`
          }
        </article>
      `;
      return;
    }

    const profile = getProfile(state.selectedProfile);
    const st = computeStats(profile);
    const visualAccent = getProfileVisualAccent(profile);
    const nextExam = st.upcomingExams[0];
    const nextExamSub = nextExam ? getSubject(profile, nextExam.subjectId) : null;
    const nextDays = nextExam ? daysUntil(nextExam.examDate) : null;
    const hasHours = st.totalCredits > 0;

    container.innerHTML = `
      ${renderStoriesBar()}
      ${renderLoveNotesBanner(profile.id)}
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Avance de la carrera</div>
          <div class="kpi-value" style="color:${esc(visualAccent)}">${st.pctApproved.toFixed(1)}%</div>
          <div class="kpi-meta">${st.approvedCount} de ${st.total} materias aprobadas</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Con regulares incluidas</div>
          <div class="kpi-value">${st.pctRegular.toFixed(1)}%</div>
          <div class="kpi-meta">${st.regularCount} regular(es) · ${st.cursandoCount} cursando</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Promedio general</div>
          <div class="kpi-value">${st.avgNoFail !== null ? st.avgNoFail.toFixed(2) : "—"}</div>
          <div class="kpi-meta">Con aplazos: <span class="mono">${st.avgWithFail !== null ? st.avgWithFail.toFixed(2) : "—"}</span> (${st.failsCount} aplazo${st.failsCount === 1 ? "" : "s"})</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Próxima mesa</div>
          <div class="kpi-value">${nextExam ? esc(formatCountdown(nextDays)) : "—"}</div>
          <div class="kpi-meta">${nextExam ? esc(`${nextExamSub ? nextExamSub.name : "Mesa"} · ${formatShortDate(nextExam.examDate)}`) : "Sin mesas próximas"}</div>
        </div>
      </div>

      <div class="split-grid">
        <article class="card">
          <div class="card-head">
            <h2 class="card-title">${hasHours ? "Progreso general y por carga horaria" : "Progreso general"}</h2>
            ${hasHours ? `<span class="kpi-meta mono">${st.approvedCredits} / ${st.totalCredits} ${esc(st.unitLabel)}</span>` : ""}
          </div>
          <div class="hero-progress">
            ${renderProgressRing(st.pctApproved, st.pctRegular, visualAccent)}
            <div class="progress-bars">
              <div class="bar-row">
                <div class="bar-meta"><span>Materias aprobadas</span><strong class="mono">${st.approvedCount} / ${st.total}</strong></div>
                <div class="bar-track"><div class="bar-fill" style="width:${st.pctApproved}%;background:${esc(visualAccent)}"></div></div>
              </div>
              ${
                hasHours
                  ? `<div class="bar-row">
                      <div class="bar-meta"><span>Avance por ${esc(st.unitLabel)}</span><strong class="mono">${st.pctCredits.toFixed(1)}%</strong></div>
                      <div class="bar-track"><div class="bar-fill is-ok" style="width:${st.pctCredits}%"></div></div>
                    </div>`
                  : ""
              }
              <div class="bar-row">
                <div class="bar-meta"><span>Aprobadas + Regulares</span><strong class="mono">${st.approvedCount + st.regularCount} / ${st.total}</strong></div>
                <div class="bar-track"><div class="bar-fill is-warn" style="width:${st.pctRegular}%"></div></div>
              </div>
            </div>
          </div>
        </article>

        <article class="card">
          <div class="card-head">
            <h2 class="card-title">Avance por año</h2>
            <button type="button" class="btn btn-secondary btn-sm" data-goto-view="plan">Ver plan</button>
          </div>
          <div class="year-bars">
            ${
              st.byYear.length
                ? st.byYear
                    .map((y) => {
                      const pct = y.total ? (y.approved / y.total) * 100 : 0;
                      return `
                        <div class="bar-row">
                          <div class="bar-meta">
                            <span>${y.year}° Año</span>
                            <span class="mono">${y.approved}/${y.total} (${Math.round(pct)}%)</span>
                          </div>
                          <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${esc(visualAccent)}"></div></div>
                        </div>`;
                    })
                    .join("")
                : `<div class="kpi-meta">Todavía no cargaste materias.</div>`
            }
          </div>
        </article>
      </div>

      <article class="card">
        <div class="card-head">
          <h2 class="card-title">Próximas mesas de ${esc(profile.name)}</h2>
          <button type="button" class="btn btn-secondary btn-sm" data-goto-view="mesas">Gestionar mesas</button>
        </div>
        ${
          st.upcomingExams.length
            ? `<div class="exam-list">${st.upcomingExams.slice(0, 4).map((e) => renderExamCard(e, false, true)).join("")}</div>`
            : `<div class="empty-state"><p>No hay mesas próximas cargadas para ${esc(profile.name)}.</p><button type="button" class="btn btn-primary btn-sm" data-action="new-exam">+ Agendar primera mesa</button></div>`
        }
      </article>
    `;
  };

  const renderPlan = () => {
    const container = document.getElementById("viewContainer");
    if (state.selectedProfile === "juntos") {
      container.innerHTML = `
        <div class="empty-state">
          <h2 class="card-title">Elegí un perfil para editar su plan</h2>
          <p>Usá el selector de arriba o tocá uno de estos botones para abrir su plan de estudios y correlativas.</p>
          <div class="action-row" style="justify-content:center;">
            ${state.data.profiles
              .map(
                (p) =>
                  `<button type="button" class="btn btn-secondary" data-profile="${esc(p.id)}"><span class="profile-dot" style="background:${esc(p.accent)}"></span>Plan de ${esc(p.name)}</button>`
              )
              .join("")}
          </div>
        </div>
      `;
      return;
    }

    const targetProfile = getProfile(state.selectedProfile);
    const unitLabel = targetProfile.unitLabel || "créd.";
    const showHours = targetProfile.subjects.some((s) => Number(s.credits) > 0);
    const q = state.planSearch.trim().toLowerCase();

    const filtered = targetProfile.subjects.filter((s) => {
      if (q && !s.name.toLowerCase().includes(q) && !(s.note || "").toLowerCase().includes(q)) return false;
      if (state.planFilter === "aprobadas") return isApproved(s.status);
      if (state.planFilter !== "todas") return s.status === state.planFilter;
      return true;
    });

    const yearsMap = new Map();
    for (const s of filtered) {
      const y = Number(s.year) || 1;
      if (!yearsMap.has(y)) yearsMap.set(y, []);
      yearsMap.get(y).push(s);
    }
    const years = Array.from(yearsMap.keys()).sort((a, b) => a - b);

    const filterDefs = [
      { id: "todas", label: "Todas" },
      { id: "aprobadas", label: "Aprobadas" },
      { id: "regular", label: "Regulares" },
      { id: "cursando", label: "Cursando" },
      { id: "pendiente", label: "Pendientes" },
    ];

    const listHtml = years.length
      ? years
          .map((year) => {
            const items = yearsMap.get(year).sort((a, b) => (a.term || 0) - (b.term || 0) || a.name.localeCompare(b.name));
            const allInYear = targetProfile.subjects.filter((s) => (Number(s.year) || 1) === year);
            const appInYear = allInYear.filter((s) => isApproved(s.status)).length;
            const yearPct = allInYear.length ? Math.round((appInYear / allInYear.length) * 100) : 0;

            return `
              <section class="year-group">
                <div class="year-header">
                  <h2 class="year-title">${year}° Año</h2>
                  <span class="year-stat mono">${appInYear}/${allInYear.length} aprobadas (${yearPct}%)</span>
                </div>
                <div class="subject-table">
                  ${items
                    .map((s) => {
                      const corr = getCorrelativaState(targetProfile, s);
                      const termText = s.term === 0 ? "Anual" : `${s.term}° cuat.`;
                      const crVal = Number(s.credits) || 0;
                      const corrText =
                        s.status === "pendiente" && (s.correlativas || []).length > 0
                          ? corr.ok
                            ? `<span class="unlock-tag">Habilitada</span>`
                            : `<span class="lock-tag">Falta: ${esc(corr.missingNames.join(", "))}</span>`
                          : "";
                      return `
                        <div class="subject-row">
                          <div class="subject-main">
                            <div class="subject-name">
                              <span>${esc(s.name)}</span>
                              <span class="badge badge-${esc(s.status)}">${esc(STATUS_LABELS[s.status] || s.status)}</span>
                            </div>
                            <div class="subject-meta">
                              <span>${termText}</span>
                              ${crVal > 0 ? `<span>${crVal} ${esc(unitLabel)}</span>` : ""}
                              ${corrText}
                              ${s.note ? `<span>· ${esc(s.note)}</span>` : ""}
                            </div>
                          </div>
                          <div class="subject-credits mono" style="font-size:0.78rem;color:var(--text-soft);">${showHours && crVal > 0 ? `${crVal} ${esc(unitLabel)}` : ""}</div>
                          <div class="grade-cell">${s.grade !== null && s.grade !== "" ? esc(s.grade) : "—"}</div>
                          <select class="status-select" data-quick-status="${esc(s.id)}" aria-label="Estado de ${esc(s.name)}">
                            ${Object.entries(STATUS_LABELS)
                              .map(([val, lbl]) => `<option value="${val}" ${s.status === val ? "selected" : ""}>${lbl}</option>`)
                              .join("")}
                          </select>
                          <button type="button" class="btn btn-secondary btn-sm" data-edit-subject="${esc(s.id)}">Editar</button>
                        </div>`;
                    })
                    .join("")}
                </div>
              </section>`;
          })
          .join("")
      : `<div class="empty-state"><p>No hay materias que coincidan con tu búsqueda o filtro.</p></div>`;

    container.innerHTML = `
      <div class="toolbar">
        <input type="search" class="search-input" id="planSearchInput" placeholder="Buscar materia o nota..." value="${esc(state.planSearch)}" />
        <div class="filter-pills">
          ${filterDefs
            .map(
              (f) => `<button type="button" class="pill ${state.planFilter === f.id ? "is-active" : ""}" data-plan-filter="${f.id}">${f.label}</button>`
            )
            .join("")}
        </div>
      </div>
      ${listHtml}
    `;

    const searchEl = document.getElementById("planSearchInput");
    searchEl.addEventListener("input", (e) => {
      state.planSearch = e.target.value;
      const caret = e.target.selectionStart;
      renderPlan();
      const ref = document.getElementById("planSearchInput");
      if (ref) {
        ref.focus();
        ref.setSelectionRange(caret, caret);
      }
    });
  };

  const renderMesas = () => {
    const container = document.getElementById("viewContainer");
    const isTogether = state.selectedProfile === "juntos";

    let exams = state.data.exams.filter((e) => isTogether || e.profileId === state.selectedProfile);
    if (state.examFilter === "proximas") {
      exams = exams.filter((e) => e.status !== "rendida" && e.status !== "ausente").sort((a, b) => (a.examDate || "").localeCompare(b.examDate || ""));
    } else if (state.examFilter === "pasadas") {
      exams = exams.filter((e) => e.status === "rendida" || e.status === "ausente").sort((a, b) => (b.examDate || "").localeCompare(a.examDate || ""));
    } else {
      exams.sort((a, b) => (a.examDate || "").localeCompare(b.examDate || ""));
    }

    const tabs = [
      { id: "proximas", label: "Próximas / activas" },
      { id: "pasadas", label: "Rendidas / historial" },
      { id: "todas", label: "Todas" },
    ];

    container.innerHTML = `
      <div class="toolbar">
        <div class="filter-pills">
          ${tabs
            .map(
              (t) => `<button type="button" class="pill ${state.examFilter === t.id ? "is-active" : ""}" data-exam-filter="${t.id}">${t.label}</button>`
            )
            .join("")}
        </div>
      </div>
      ${
        exams.length
          ? `<div class="exam-list">${exams.map((e) => renderExamCard(e, isTogether, false)).join("")}</div>`
          : `<div class="empty-state"><p>No hay mesas cargadas en esta vista.</p><button type="button" class="btn btn-primary btn-sm" data-action="new-exam">+ Agendar mesa</button></div>`
      }
    `;
  };

  const renderAjustes = () => {
    const container = document.getElementById("viewContainer");
    const profileForms = state.data.profiles
      .map(
        (p) => `
        <form class="card form-stack" data-profile-form="${esc(p.id)}">
          <div class="card-head" style="margin-bottom:4px;">
            <h2 class="card-title" style="display:flex;align-items:center;gap:8px;">
              <span class="profile-dot" style="background:${esc(p.accent)};width:10px;height:10px;"></span>
              Perfil: ${esc(p.name)}
            </h2>
          </div>
          <div class="grid-2">
            <div class="field">
              <label>Nombre</label>
              <input type="text" name="name" value="${esc(p.name)}" required />
            </div>
            <div class="field">
              <label>Color distintivo</label>
              <input type="color" name="accent" value="${esc(p.accent)}" />
            </div>
          </div>
          <div class="field">
            <label>Carrera</label>
            <input type="text" name="career" value="${esc(p.career)}" required />
          </div>
          <div class="field">
            <label>Universidad / Instituto</label>
            <input type="text" name="university" value="${esc(p.university)}" />
          </div>
          <div class="grid-2">
            <div class="field">
              <label>Año de plan</label>
              <input type="text" name="planYear" value="${esc(p.planYear || "")}" placeholder="Ej: 2025" />
            </div>
            <div class="field">
              <label>Nota mínima aprobación</label>
              <input type="number" name="passGrade" min="1" max="10" value="${Number(p.passGrade) || 4}" />
            </div>
          </div>
          <div class="action-row" style="margin-top:4px;">
            <button type="submit" class="btn btn-primary btn-sm">Guardar perfil</button>
          </div>
        </form>`
      )
      .join("");

    const syncCfg = getSyncConfig();
    const syncConnected = Boolean(syncCfg.dbUrl);

    container.innerHTML = `
      <div class="settings-grid">${profileForms}</div>
      <article class="card" style="margin-bottom:18px;">
        <div class="card-head">
          <h2 class="card-title">Sincronización en vivo entre dispositivos</h2>
          <span class="badge ${syncState.status === "connected" ? "badge-aprobada" : syncState.status === "error" ? "badge-alert" : "badge-pendiente"}">
            ${syncState.status === "connected" ? "Conectado en vivo" : syncState.status === "connecting" ? "Conectando..." : syncState.status === "error" ? "Error de conexión" : "Solo local"}
          </span>
        </div>
        <p class="page-subtitle" style="margin-bottom:12px;">
          Conectá una base gratuita de <strong>Firebase Realtime Database</strong> para que todo lo que actualices en tu celular o PC se vea al instante en el dispositivo de tu pareja.
        </p>
        <ol class="sync-steps">
          <li>Entrá a <span class="mono">console.firebase.google.com</span>, creá un proyecto gratis y abrí <strong>Compilación → Realtime Database</strong>.</li>
          <li>Tocá <strong>Crear base de datos</strong> y elegí iniciar en <strong>modo de prueba</strong>.</li>
          <li>Copiá la URL que aparece arriba (ej: <span class="mono">https://tu-proyecto-default-rtdb.firebaseio.com</span>) y pegala acá abajo.</li>
          <li>Tocá <strong>Copiar enlace para otro dispositivo</strong> y mandáselo por WhatsApp a la otra persona: al abrirlo se conecta solo.</li>
        </ol>
        <form id="syncConfigForm">
          <div class="grid-2">
            <div class="field">
              <label for="syncDbUrl">URL de Firebase Realtime Database</label>
              <input type="url" id="syncDbUrl" value="${esc(syncCfg.dbUrl)}" placeholder="https://tu-proyecto-default-rtdb.firebaseio.com" />
            </div>
            <div class="field">
              <label for="syncRoom">Código de sala compartido</label>
              <input type="text" id="syncRoom" value="${esc(syncCfg.room)}" placeholder="gustavo-flor" />
            </div>
          </div>
          <div class="action-row">
            <button type="submit" class="btn btn-primary">Guardar y conectar</button>
            <button type="button" class="btn btn-secondary" id="syncNowBtn" ${syncConnected ? "" : "disabled"}>Sincronizar ahora</button>
            <button type="button" class="btn btn-secondary" id="copySyncLinkBtn" ${syncConnected ? "" : "disabled"}>Copiar enlace para otro dispositivo</button>
            <button type="button" class="btn btn-danger-ghost" id="disconnectSyncBtn" ${syncConnected ? "" : "hidden"}>Desconectar</button>
          </div>
        </form>
      </article>
      <article class="card" style="margin-bottom:18px;">
        <div class="card-head">
          <h2 class="card-title">Copia automática de Instantáneas en Google Drive</h2>
          <span class="badge ${state.data.driveWebhookUrl ? "badge-aprobada" : "badge-pendiente"}">
            ${state.data.driveWebhookUrl ? "Activado" : "Opcional"}
          </span>
        </div>
        <p class="page-subtitle" style="margin-bottom:12px;">
          Si pegás la URL de tu Google Apps Script acá abajo, cada foto que suban a <strong>Instantáneas</strong> se guarda automáticamente en tu carpeta de Google Drive (incluso después de que desaparezca a las 24 hs).
        </p>
        <form id="driveBackupForm">
          <div class="field">
            <label for="driveWebhookUrl">URL del Web App de Google Apps Script</label>
            <input type="url" id="driveWebhookUrl" value="${esc(state.data.driveWebhookUrl || "")}" placeholder="https://script.google.com/macros/s/.../exec" />
          </div>
          <div class="action-row">
            <button type="submit" class="btn btn-primary">Guardar enlace de Drive</button>
          </div>
        </form>
      </article>
      <article class="card">
        <div class="card-head">
          <h2 class="card-title">Respaldo y publicación en GitHub Pages</h2>
        </div>
        <p class="page-subtitle" style="margin-bottom:14px;">
          Todos los cambios se guardan automáticamente en este navegador (<span class="mono">localStorage</span>).
          Exportá el archivo JSON para hacer backup, pasárselo a tu pareja o reemplazar <span class="mono">data/planes.json</span> en tu repositorio de GitHub.
        </p>
        <div class="action-row">
          <button type="button" class="btn btn-primary" id="exportJsonBtn">Exportar respaldo JSON</button>
          <button type="button" class="btn btn-secondary" id="importJsonBtn">Importar JSON</button>
          <input type="file" accept="application/json,.json" id="importJsonInput" class="file-input-hidden" />
          <button type="button" class="btn btn-danger-ghost" id="resetDataBtn">Restaurar planes oficiales</button>
        </div>
      </article>
    `;

    document.getElementById("syncConfigForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const dbUrl = document.getElementById("syncDbUrl").value;
      const room = document.getElementById("syncRoom").value;
      const saved = saveSyncConfig({ dbUrl, room });
      if (!saved.dbUrl) {
        disconnectSync();
        toast("Ingresá una URL válida de Firebase Realtime Database");
        render();
        return;
      }
      connectSync();
      await pullFromRemote(false);
      render();
    });

    document.getElementById("syncNowBtn").addEventListener("click", async () => {
      const ok = await pushToRemote(false);
      if (ok) render();
    });

    document.getElementById("copySyncLinkBtn").addEventListener("click", async () => {
      const link = buildShareUrl();
      if (!link) return;
      try {
        await navigator.clipboard.writeText(link);
        toast("Enlace copiado. Mandáselo al otro dispositivo");
      } catch {
        prompt("Copiá este enlace y abrilo en el otro dispositivo:", link);
      }
    });

    document.getElementById("disconnectSyncBtn").addEventListener("click", () => {
      saveSyncConfig({ dbUrl: "", room: DEFAULT_SYNC.room });
      disconnectSync();
      toast("Sincronización desconectada");
      render();
    });

    document.querySelectorAll("[data-profile-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const p = getProfile(form.getAttribute("data-profile-form"));
        if (!p) return;
        const fd = new FormData(form);
        p.name = String(fd.get("name") || "").trim() || p.name;
        p.accent = String(fd.get("accent") || p.accent);
        p.career = String(fd.get("career") || "").trim() || p.career;
        p.university = String(fd.get("university") || "").trim();
        p.planYear = String(fd.get("planYear") || "").trim();
        p.passGrade = Number(fd.get("passGrade")) || 4;
        saveData();
        render();
      });
    });

    document.getElementById("driveBackupForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.data.driveWebhookUrl = document.getElementById("driveWebhookUrl").value.trim();
      saveData();
      render();
    });

    document.getElementById("exportJsonBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state.data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "planes.json";
      a.click();
      URL.revokeObjectURL(url);
      toast("Respaldo planes.json descargado");
    });

    const fileInput = document.getElementById("importJsonInput");
    document.getElementById("importJsonBtn").addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!parsed || !Array.isArray(parsed.profiles) || !Array.isArray(parsed.exams)) throw new Error("inválido");
        state.data = parsed;
        if (state.selectedProfile !== "juntos" && !getProfile(state.selectedProfile)) {
          state.selectedProfile = state.data.profiles[0].id;
        }
        saveData(true);
        toast("Datos importados correctamente");
        render();
      } catch {
        toast("No se pudo leer el archivo JSON");
      } finally {
        fileInput.value = "";
      }
    });

    document.getElementById("resetDataBtn").addEventListener("click", () => {
      if (!confirm("¿Seguro que querés restaurar los planes oficiales en blanco?")) return;
      state.data = structuredClone(DEFAULT_DATA);
      state.selectedProfile = state.data.profiles[0].id;
      saveData(true);
      toast("Planes oficiales restaurados");
      render();
    });
  };

  const render = () => {
    applyAccent();
    renderProfileSwitcher();
    renderStreakHeader();
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-view") === state.activeView);
    });
    renderPageHead();
    if (state.activeView === "resumen") renderResumen();
    else if (state.activeView === "plan") renderPlan();
    else if (state.activeView === "mesas") renderMesas();
    else if (state.activeView === "recordatorios") renderRecordatorios();
    else if (state.activeView === "horarios") renderHorarios();
    else renderAjustes();
    updateSavedLabel();
  };

  const renderReminderListHtml = (profile, items) => {
    if (!items.length) {
      return `<div class="empty-state" style="padding:18px;">No hay recordatorios para mostrar.</div>`;
    }
    const sorted = [...items].sort((a, b) => {
      if (Boolean(a.done) !== Boolean(b.done)) return a.done ? 1 : -1;
      if (a.priority !== b.priority) return a.priority === "alta" ? -1 : 1;
      if (a.date && b.date) return a.date.localeCompare(b.date);
      if (a.date) return -1;
      if (b.date) return 1;
      return 0;
    });
    return `
      <div class="reminder-list">
        ${sorted
          .map((r) => {
            const dLeft = r.date ? daysUntil(r.date) : null;
            const dateBadge = r.date
              ? `<span class="badge ${dLeft !== null && dLeft <= 2 && !r.done ? "badge-alert" : "badge-pendiente"}">${formatShortDate(r.date)}${dLeft !== null && !r.done ? ` · ${formatCountdown(dLeft)}` : ""}</span>`
              : "";
            const prioBadge = r.priority === "alta" && !r.done ? `<span class="badge badge-regular">Importante</span>` : "";
            const waBadge = r.notifyMode === "scheduled" && r.notifyDate && !r.done
              ? `<span class="badge badge-cursando">📲 ${esc(formatShortDate(r.notifyDate))}${r.notifyTime ? ` ${esc(r.notifyTime)}` : ""}</span>`
              : "";
            return `
              <div class="reminder-item ${r.done ? "is-done" : ""}">
                <label class="reminder-main">
                  <input type="checkbox" class="reminder-check" data-toggle-reminder="${esc(r.id)}" ${r.done ? "checked" : ""} />
                  <div>
                    <div class="reminder-title">${esc(r.title)}</div>
                    ${r.notes ? `<div class="schedule-loc">${esc(r.notes)}</div>` : ""}
                    ${dateBadge || prioBadge || waBadge ? `<div class="reminder-meta">${prioBadge}${dateBadge}${waBadge}</div>` : ""}
                  </div>
                </label>
                <div class="reminder-actions">
                  <button type="button" class="btn btn-secondary btn-sm" data-edit-reminder="${esc(r.id)}">Editar</button>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  };

  const renderRecordatorios = () => {
    const container = document.getElementById("viewContainer");
    const all = Array.isArray(state.data.reminders) ? state.data.reminders : [];
    const filterFn = (r) => {
      if (state.reminderFilter === "pendientes") return !r.done;
      if (state.reminderFilter === "completados") return Boolean(r.done);
      return true;
    };

    const toolbar = `
      <div class="toolbar">
        <div class="pill-group">
          <button type="button" class="pill ${state.reminderFilter === "pendientes" ? "is-active" : ""}" data-rem-filter="pendientes">Pendientes</button>
          <button type="button" class="pill ${state.reminderFilter === "completados" ? "is-active" : ""}" data-rem-filter="completados">Completados</button>
          <button type="button" class="pill ${state.reminderFilter === "todos" ? "is-active" : ""}" data-rem-filter="todos">Todos</button>
        </div>
      </div>
    `;

    if (state.selectedProfile === "juntos") {
      const cards = state.data.profiles
        .map((p) => {
          const items = all.filter((r) => r.profileId === p.id && filterFn(r));
          const pendingCount = all.filter((r) => r.profileId === p.id && !r.done).length;
          return `
            <article class="card">
              <div class="card-head">
                <h2 class="card-title" style="color:${esc(p.accent)}">${esc(p.name)}</h2>
                <button type="button" class="btn btn-secondary btn-sm" data-action="new-reminder" data-profile-id="${esc(p.id)}">+ Agregar (${pendingCount})</button>
              </div>
              ${renderReminderListHtml(p, items)}
            </article>
          `;
        })
        .join("");
      container.innerHTML = `${toolbar}<div class="split-profile-grid">${cards}</div>`;
      return;
    }

    const profile = getProfile(state.selectedProfile);
    const items = all.filter((r) => r.profileId === profile.id && filterFn(r));
    container.innerHTML = `
      ${toolbar}
      <article class="card">
        ${renderReminderListHtml(profile, items)}
      </article>
    `;
  };

  const renderScheduleProfileHtml = (profile, slots) => {
    if (!slots.length) {
      return `<div class="empty-state">Todavía no hay horarios cargados para ${esc(profile.name)}. Tocá <strong>+ Agregar horario</strong> para armar la semana.</div>`;
    }
    const todayNum = new Date().getDay();
    const dayCards = Object.entries(DAYS_ES)
      .map(([dayNum, dayName]) => {
        const daySlots = slots
          .filter((s) => Number(s.day) === Number(dayNum))
          .sort((a, b) => String(a.startTime || "").localeCompare(String(b.startTime || "")));
        if (!daySlots.length) return "";
        const isToday = Number(dayNum) === todayNum;
        return `
          <div class="schedule-day-card ${isToday ? "is-today" : ""}">
            <h3 class="schedule-day-title">
              <span>${esc(dayName)}${isToday ? " · Hoy" : ""}</span>
              <span class="badge ${isToday ? "badge-cursando" : "badge-pendiente"}">${daySlots.length}</span>
            </h3>
            <div class="schedule-slot-list">
              ${daySlots
                .map(
                  (s) => `
                <div class="schedule-slot">
                  <div>
                    <span class="schedule-time">${esc(s.startTime)} – ${esc(s.endTime)} hs</span>
                    <div class="schedule-subject">${esc(s.subjectName)}</div>
                    ${s.location ? `<div class="schedule-loc">📍 ${esc(s.location)}</div>` : ""}
                    ${s.notes ? `<div class="schedule-loc">${esc(s.notes)}</div>` : ""}
                  </div>
                  <button type="button" class="btn btn-secondary btn-sm" data-edit-schedule="${esc(s.id)}">Editar</button>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `;
      })
      .filter(Boolean)
      .join("");
    return `<div class="schedule-grid">${dayCards}</div>`;
  };

  const renderHorarios = () => {
    const container = document.getElementById("viewContainer");
    const all = Array.isArray(state.data.schedules) ? state.data.schedules : [];

    if (state.selectedProfile === "juntos") {
      const sections = state.data.profiles
        .map((p) => {
          const slots = all.filter((s) => s.profileId === p.id);
          return `
            <article class="card" style="margin-bottom:18px;">
              <div class="card-head">
                <h2 class="card-title" style="color:${esc(p.accent)}">Horarios de ${esc(p.name)}</h2>
                <button type="button" class="btn btn-secondary btn-sm" data-action="new-schedule" data-profile-id="${esc(p.id)}">+ Agregar horario</button>
              </div>
              ${renderScheduleProfileHtml(p, slots)}
            </article>
          `;
        })
        .join("");
      container.innerHTML = sections;
      return;
    }

    const profile = getProfile(state.selectedProfile);
    const slots = all.filter((s) => s.profileId === profile.id);
    container.innerHTML = renderScheduleProfileHtml(profile, slots);
  };

  const openStoryUploadModal = () => {
    const modal = document.getElementById("storyUploadModal");
    const authorSel = document.getElementById("storyAuthorId");
    authorSel.innerHTML = state.data.profiles.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("");
    if (state.selectedProfile !== "juntos" && getProfile(state.selectedProfile)) {
      authorSel.value = state.selectedProfile;
    }
    pendingStoryDataUrl = "";
    document.getElementById("storyPreviewImg").hidden = true;
    document.getElementById("storyPreviewImg").src = "";
    document.getElementById("storyCaption").value = "";
    document.getElementById("storySubmitBtn").disabled = true;
    document.getElementById("storyCameraInput").value = "";
    document.getElementById("storyGalleryInput").value = "";
    modal.showModal();
  };

  const renderCurrentStoryFrame = () => {
    const story = activeStoryQueue[activeStoryIndex];
    if (!story) {
      document.getElementById("storyViewModal").close();
      return;
    }
    const author = getProfile(story.authorId);
    const barsEl = document.getElementById("storyProgressBars");
    barsEl.innerHTML = activeStoryQueue
      .map((_, i) => `<div class="story-progress-seg ${i < activeStoryIndex ? "is-done" : i === activeStoryIndex ? "is-active" : ""}"></div>`)
      .join("");

    document.getElementById("storyViewDot").style.background = author ? author.accent : "#ffffff";
    document.getElementById("storyViewTitle").textContent = author ? author.name : "Instantánea";
    document.getElementById("storyViewMeta").textContent = `${activeStoryIndex + 1}/${activeStoryQueue.length} · Expira en ${formatStoryRemaining(story.createdAtMs)}`;
    document.getElementById("storyViewImg").src = story.imageData;

    const capEl = document.getElementById("storyViewCaption");
    capEl.textContent = story.caption || "";
    capEl.hidden = !story.caption;

    document.getElementById("storyPrevHint").hidden = activeStoryIndex === 0;
    document.getElementById("storyNextHint").hidden = activeStoryQueue.length <= 1 && activeStoryIndex === 0;

    const dlBtn = document.getElementById("downloadStoryBtn");
    dlBtn.href = story.imageData;
    dlBtn.download = `instantanea-${author ? author.id : "foto"}-${new Date(story.createdAtMs).toISOString().slice(0, 10)}.jpg`;

    const canDelete = state.selectedProfile === story.authorId;
    document.getElementById("deleteStoryBtn").hidden = !canDelete;
  };

  const openAuthorStoriesModal = (authorId) => {
    const active = pruneExpiredStories(state.data.stories);
    const queue = active.filter((s) => s.authorId === authorId);
    if (!queue.length) {
      toast("No hay instantáneas activas");
      render();
      return;
    }
    activeStoryQueue = queue;
    activeStoryIndex = 0;
    renderCurrentStoryFrame();
    document.getElementById("storyViewModal").showModal();
  };

  const openLoveNoteModal = () => {
    const modal = document.getElementById("loveNoteModal");
    const fromSel = document.getElementById("loveFromId");
    const toSel = document.getElementById("loveToId");
    const options = state.data.profiles.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("");
    fromSel.innerHTML = options;
    toSel.innerHTML = options;

    const current = state.selectedProfile === "juntos" ? state.data.profiles[0].id : state.selectedProfile;
    const other = state.data.profiles.find((p) => p.id !== current)?.id || current;
    toSel.value = current;
    fromSel.value = other;
    document.getElementById("loveMessage").value = "";
    document.getElementById("loveNotifyMode").value = "now";
    document.getElementById("loveNotifyDate").value = new Date().toISOString().slice(0, 10);
    document.getElementById("loveNotifyTime").value = "09:00";
    document.getElementById("loveScheduleFields").hidden = true;
    modal.showModal();
  };

  const openReminderModal = (remId = null, defaultProfileId = null) => {
    const modal = document.getElementById("reminderModal");
    const list = Array.isArray(state.data.reminders) ? state.data.reminders : [];
    const rem = remId ? list.find((r) => r.id === remId) : null;
    const isEdit = Boolean(rem);

    const profSelect = document.getElementById("remProfileId");
    profSelect.innerHTML = state.data.profiles.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("");
    const activePid = rem
      ? rem.profileId
      : defaultProfileId || (state.selectedProfile === "juntos" ? state.data.profiles[0].id : state.selectedProfile);
    profSelect.value = activePid;

    const notifyMode = rem ? (rem.notifyMode || (rem.priority === "alta" ? "now" : "none")) : "now";
    document.getElementById("reminderModalTitle").textContent = isEdit ? "Editar recordatorio" : "Nuevo recordatorio";
    document.getElementById("remId").value = rem ? rem.id : "";
    document.getElementById("remTitle").value = rem ? rem.title : "";
    document.getElementById("remDate").value = rem ? rem.date || "" : "";
    document.getElementById("remPriority").value = rem ? rem.priority || "normal" : "normal";
    document.getElementById("remNotifyMode").value = notifyMode;
    document.getElementById("remNotifyDate").value = rem && rem.notifyDate ? rem.notifyDate : new Date().toISOString().slice(0, 10);
    document.getElementById("remNotifyTime").value = rem && rem.notifyTime ? rem.notifyTime : "09:00";
    document.getElementById("remScheduleFields").hidden = notifyMode !== "scheduled";
    document.getElementById("remNotes").value = rem ? rem.notes || "" : "";
    document.getElementById("deleteReminderBtn").hidden = !isEdit;
    modal.showModal();
  };

  const populateScheduleSubjects = (profileId) => {
    const profile = getProfile(profileId);
    const dl = document.getElementById("schSubjectsList");
    if (!dl || !profile) return;
    dl.innerHTML = profile.subjects.map((s) => `<option value="${esc(s.name)}"></option>`).join("");
  };

  const openScheduleModal = (schId = null, defaultProfileId = null) => {
    const modal = document.getElementById("scheduleModal");
    const list = Array.isArray(state.data.schedules) ? state.data.schedules : [];
    const sch = schId ? list.find((s) => s.id === schId) : null;
    const isEdit = Boolean(sch);

    const profSelect = document.getElementById("schProfileId");
    profSelect.innerHTML = state.data.profiles.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("");
    const activePid = sch
      ? sch.profileId
      : defaultProfileId || (state.selectedProfile === "juntos" ? state.data.profiles[0].id : state.selectedProfile);
    profSelect.value = activePid;
    populateScheduleSubjects(activePid);

    document.getElementById("scheduleModalTitle").textContent = isEdit ? "Editar horario" : "Nuevo horario";
    document.getElementById("schId").value = sch ? sch.id : "";
    document.getElementById("schDay").value = sch ? String(sch.day) : "1";
    document.getElementById("schSubjectName").value = sch ? sch.subjectName : "";
    document.getElementById("schStart").value = sch ? sch.startTime : "18:00";
    document.getElementById("schEnd").value = sch ? sch.endTime : "20:00";
    document.getElementById("schLocation").value = sch ? sch.location || "" : "";
    document.getElementById("schNotes").value = sch ? sch.notes || "" : "";
    document.getElementById("deleteScheduleBtn").hidden = !isEdit;
    modal.showModal();
  };

  const openSubjectModal = (subjectId = null) => {
    const profileId = state.selectedProfile === "juntos" ? state.data.profiles[0].id : state.selectedProfile;
    const profile = getProfile(profileId);
    if (!profile) return;

    const modal = document.getElementById("subjectModal");
    const isEdit = Boolean(subjectId);
    const sub = isEdit ? getSubject(profile, subjectId) : null;

    document.getElementById("subjectModalTitle").textContent = isEdit ? "Editar materia" : `Nueva materia (${profile.name})`;
    document.getElementById("subId").value = sub ? sub.id : "";
    document.getElementById("subProfileId").value = profile.id;
    document.getElementById("subName").value = sub ? sub.name : "";
    document.getElementById("subYear").value = sub ? sub.year : 1;
    document.getElementById("subTerm").value = sub ? String(sub.term) : "1";
    document.getElementById("subCredits").value = sub ? (sub.credits ?? 0) : 0;
    document.getElementById("subStatus").value = sub ? sub.status : "pendiente";
    document.getElementById("subGrade").value = sub && sub.grade !== null ? sub.grade : "";
    document.getElementById("subAttempts").value = sub && Array.isArray(sub.attempts) ? sub.attempts.join(", ") : "";
    document.getElementById("subNote").value = sub ? sub.note || "" : "";

    const corrList = document.getElementById("subCorrelativasList");
    const selectedCorr = new Set(sub?.correlativas || []);
    const candidates = profile.subjects.filter((s) => !sub || s.id !== sub.id);
    corrList.innerHTML = candidates.length
      ? candidates
          .sort((a, b) => a.year - b.year || a.name.localeCompare(b.name))
          .map(
            (c) => `
          <label class="chip-check">
            <input type="checkbox" value="${esc(c.id)}" ${selectedCorr.has(c.id) ? "checked" : ""} />
            <span>${esc(c.name)}</span>
          </label>`
          )
          .join("")
      : `<span class="field-hint">Cargá más materias para vincular correlativas.</span>`;

    document.getElementById("deleteSubjectBtn").hidden = !isEdit;
    modal.showModal();
  };

  const populateExamSubjects = (profileId, selectedSubjectId = "") => {
    const profile = getProfile(profileId);
    const select = document.getElementById("examSubjectId");
    if (!profile || !profile.subjects.length) {
      select.innerHTML = `<option value="">(Sin materias cargadas)</option>`;
      return;
    }
    const sorted = [...profile.subjects].sort((a, b) => a.year - b.year || a.name.localeCompare(b.name));
    select.innerHTML = sorted
      .map(
        (s) =>
          `<option value="${esc(s.id)}" ${s.id === selectedSubjectId ? "selected" : ""}>${esc(s.name)} (${s.year}°)</option>`
      )
      .join("");
  };

  const openExamModal = (examId = null) => {
    const modal = document.getElementById("examModal");
    const isEdit = Boolean(examId);
    const exam = isEdit ? state.data.exams.find((e) => e.id === examId) : null;
    const defaultProfileId =
      exam?.profileId || (state.selectedProfile === "juntos" ? state.data.profiles[0].id : state.selectedProfile);

    document.getElementById("examModalTitle").textContent = isEdit ? "Editar mesa de examen" : "Nueva mesa de examen";
    document.getElementById("examId").value = exam ? exam.id : "";

    const profileSelect = document.getElementById("examProfileId");
    profileSelect.innerHTML = state.data.profiles
      .map(
        (p) =>
          `<option value="${esc(p.id)}" ${p.id === defaultProfileId ? "selected" : ""}>${esc(p.name)} (${esc(p.career)})</option>`
      )
      .join("");

    populateExamSubjects(defaultProfileId, exam?.subjectId || "");
    document.getElementById("examDate").value = exam ? exam.examDate : "";
    document.getElementById("examTime").value = exam ? exam.time || "09:00" : "09:00";
    document.getElementById("examRegClose").value = exam ? exam.registrationClose || "" : "";
    document.getElementById("examCall").value = exam ? exam.call || "" : "";
    document.getElementById("examLocation").value = exam ? exam.location || "" : "";
    document.getElementById("examStatus").value = exam ? exam.status : "anotado";
    document.getElementById("examGrade").value = exam && exam.grade !== null ? exam.grade : "";
    document.getElementById("examNotes").value = exam ? exam.notes || "" : "";
    document.getElementById("examSyncSubject").checked = true;
    document.getElementById("deleteExamBtn").hidden = !isEdit;
    modal.showModal();
  };

  const bindGlobalEvents = () => {
    document.getElementById("syncStatusBtn").addEventListener("click", () => {
      state.activeView = "ajustes";
      render();
    });

    document.getElementById("themeToggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      applyTheme(current === "dark" ? "light" : "dark");
      applyAccent();
    });

    document.addEventListener("click", (e) => {
      const profileBtn = e.target.closest("[data-profile]");
      if (profileBtn) {
        state.selectedProfile = profileBtn.getAttribute("data-profile");
        render();
        return;
      }
      const navTab = e.target.closest("[data-view], [data-goto-view]");
      if (navTab) {
        state.activeView = navTab.getAttribute("data-view") || navTab.getAttribute("data-goto-view");
        render();
        return;
      }
      const planFilter = e.target.closest("[data-plan-filter]");
      if (planFilter) {
        state.planFilter = planFilter.getAttribute("data-plan-filter");
        renderPlan();
        return;
      }
      const examFilter = e.target.closest("[data-exam-filter]");
      if (examFilter) {
        state.examFilter = examFilter.getAttribute("data-exam-filter");
        renderMesas();
        return;
      }
      const remFilter = e.target.closest("[data-rem-filter]");
      if (remFilter) {
        state.reminderFilter = remFilter.getAttribute("data-rem-filter");
        renderRecordatorios();
        return;
      }
      const actionBtn = e.target.closest("[data-action]");
      if (actionBtn) {
        const act = actionBtn.getAttribute("data-action");
        const pid = actionBtn.getAttribute("data-profile-id");
        if (act === "new-subject") openSubjectModal();
        if (act === "new-exam") openExamModal();
        if (act === "new-reminder") openReminderModal(null, pid);
        if (act === "new-schedule") openScheduleModal(null, pid);
        if (act === "new-lovenote") openLoveNoteModal();
        if (act === "new-story") openStoryUploadModal();
        return;
      }
      const viewAuthorBtn = e.target.closest("[data-view-author-stories]");
      if (viewAuthorBtn) {
        openAuthorStoriesModal(viewAuthorBtn.getAttribute("data-view-author-stories"));
        return;
      }
      const lovePresetBtn = e.target.closest("[data-love-preset]");
      if (lovePresetBtn) {
        document.getElementById("loveMessage").value = lovePresetBtn.getAttribute("data-love-preset");
        return;
      }
      const delLoveBtn = e.target.closest("[data-delete-lovenote]");
      if (delLoveBtn) {
        const nid = delLoveBtn.getAttribute("data-delete-lovenote");
        state.data.loveNotes = (state.data.loveNotes || []).filter((n) => n.id !== nid);
        saveData();
        render();
        return;
      }
      const editSubBtn = e.target.closest("[data-edit-subject]");
      if (editSubBtn) {
        openSubjectModal(editSubBtn.getAttribute("data-edit-subject"));
        return;
      }
      const editExamBtn = e.target.closest("[data-edit-exam]");
      if (editExamBtn) {
        openExamModal(editExamBtn.getAttribute("data-edit-exam"));
        return;
      }
      const editRemBtn = e.target.closest("[data-edit-reminder]");
      if (editRemBtn) {
        openReminderModal(editRemBtn.getAttribute("data-edit-reminder"));
        return;
      }
      const editSchBtn = e.target.closest("[data-edit-schedule]");
      if (editSchBtn) {
        openScheduleModal(editSchBtn.getAttribute("data-edit-schedule"));
        return;
      }
      const closeBtn = e.target.closest("[data-close-modal]");
      if (closeBtn) {
        const target = document.getElementById(closeBtn.getAttribute("data-close-modal"));
        if (target) target.close();
        return;
      }
      const petSpeciesBtn = e.target.closest("[data-select-pet-species]");
      if (petSpeciesBtn) {
        const chosen = petSpeciesBtn.getAttribute("data-select-pet-species");
        const input = document.getElementById("streakPetSpeciesInput");
        const nameInput = document.getElementById("streakPetNameInput");
        if (input) input.value = chosen;
        document.querySelectorAll("[data-select-pet-species]").forEach((b) => {
          b.classList.toggle("is-selected", b.getAttribute("data-select-pet-species") === chosen);
        });
        const currentPet = normalizeStreakPet(state.data.streakPet);
        if (nameInput && Object.values(PET_SPECIES).some((s) => s.defaultName === nameInput.value.trim()) && chosen !== currentPet.species) {
          nameInput.value = PET_SPECIES[chosen].defaultName;
        }
      }
    });

    document.getElementById("streakHeaderBtn").addEventListener("click", openStreakPetModal);

    document.getElementById("streakUploadFromModalBtn").addEventListener("click", () => {
      document.getElementById("streakPetModal").close();
      openStoryUploadModal();
    });

    document.getElementById("streakPetForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const species = document.getElementById("streakPetSpeciesInput")?.value || "cat";
      const rawName = document.getElementById("streakPetNameInput")?.value || "";
      state.data.streakPet = normalizeStreakPet({ species, name: rawName });
      saveData();
      document.getElementById("streakPetModal").close();
      renderStreakHeader();
    });

    document.addEventListener("change", (e) => {
      const remCheck = e.target.closest("[data-toggle-reminder]");
      if (remCheck) {
        const remId = remCheck.getAttribute("data-toggle-reminder");
        state.data.reminders = Array.isArray(state.data.reminders) ? state.data.reminders : [];
        const rem = state.data.reminders.find((r) => r.id === remId);
        if (rem) {
          rem.done = remCheck.checked;
          saveData();
          renderRecordatorios();
        }
        return;
      }
      const statusSel = e.target.closest("[data-quick-status]");
      if (statusSel) {
        const profile = getProfile(state.selectedProfile);
        const sub = getSubject(profile, statusSel.getAttribute("data-quick-status"));
        if (sub) {
          sub.status = statusSel.value;
          saveData();
          render();
        }
      }
    });

    document.getElementById("examProfileId").addEventListener("change", (e) => {
      populateExamSubjects(e.target.value);
    });

    document.getElementById("subjectForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("subId").value;
      const profile = getProfile(document.getElementById("subProfileId").value);
      if (!profile) return;

      const gradeRaw = document.getElementById("subGrade").value.trim();
      const grade = gradeRaw === "" ? null : Number(gradeRaw);
      const attemptsRaw = document.getElementById("subAttempts").value.trim();
      const attempts = attemptsRaw
        ? attemptsRaw
            .split(",")
            .map((v) => Number(v.trim()))
            .filter((n) => !Number.isNaN(n) && n >= 1 && n <= 10)
        : grade !== null && !Number.isNaN(grade)
        ? [grade]
        : [];

      const correlativas = Array.from(
        document.querySelectorAll("#subCorrelativasList input[type='checkbox']:checked")
      ).map((el) => el.value);

      const payload = {
        id: id || uid("sub"),
        name: document.getElementById("subName").value.trim(),
        year: Number(document.getElementById("subYear").value) || 1,
        term: Number(document.getElementById("subTerm").value),
        credits: Number(document.getElementById("subCredits").value) || 0,
        status: document.getElementById("subStatus").value,
        grade: grade !== null && !Number.isNaN(grade) ? grade : null,
        attempts,
        correlativas,
        note: document.getElementById("subNote").value.trim(),
      };

      const idx = profile.subjects.findIndex((s) => s.id === payload.id);
      if (idx >= 0) profile.subjects[idx] = payload;
      else profile.subjects.push(payload);

      saveData();
      document.getElementById("subjectModal").close();
      render();
    });

    document.getElementById("deleteSubjectBtn").addEventListener("click", () => {
      const id = document.getElementById("subId").value;
      const profile = getProfile(document.getElementById("subProfileId").value);
      if (!profile || !id) return;
      if (!confirm("¿Eliminar esta materia y sus mesas asociadas?")) return;
      profile.subjects = profile.subjects.filter((s) => s.id !== id);
      profile.subjects.forEach((s) => {
        s.correlativas = (s.correlativas || []).filter((cid) => cid !== id);
      });
      state.data.exams = state.data.exams.filter((ex) => ex.subjectId !== id);
      saveData();
      document.getElementById("subjectModal").close();
      render();
    });

    document.getElementById("examForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("examId").value;
      const profileId = document.getElementById("examProfileId").value;
      const subjectId = document.getElementById("examSubjectId").value;
      const gradeRaw = document.getElementById("examGrade").value.trim();
      const grade = gradeRaw === "" ? null : Number(gradeRaw);

      const payload = {
        id: id || uid("ex"),
        profileId,
        subjectId,
        examDate: document.getElementById("examDate").value,
        time: document.getElementById("examTime").value,
        registrationClose: document.getElementById("examRegClose").value,
        call: document.getElementById("examCall").value.trim(),
        location: document.getElementById("examLocation").value.trim(),
        status: document.getElementById("examStatus").value,
        grade: grade !== null && !Number.isNaN(grade) ? grade : null,
        notes: document.getElementById("examNotes").value.trim(),
      };

      const idx = state.data.exams.findIndex((ex) => ex.id === payload.id);
      const prevGrade = idx >= 0 ? state.data.exams[idx].grade : null;
      if (idx >= 0) state.data.exams[idx] = payload;
      else state.data.exams.push(payload);

      if (document.getElementById("examSyncSubject").checked && payload.grade !== null) {
        const profile = getProfile(profileId);
        const sub = getSubject(profile, subjectId);
        if (sub) {
          const passGrade = Number(profile.passGrade) || 4;
          sub.attempts = Array.isArray(sub.attempts) ? sub.attempts : [];
          if (idx < 0 || prevGrade !== payload.grade) sub.attempts.push(payload.grade);
          if (payload.grade >= passGrade) {
            sub.status = "aprobada";
            sub.grade = payload.grade;
          }
        }
      }

      saveData();
      document.getElementById("examModal").close();
      render();
    });

    document.getElementById("deleteExamBtn").addEventListener("click", () => {
      const id = document.getElementById("examId").value;
      if (!id) return;
      if (!confirm("¿Eliminar esta mesa de examen?")) return;
      state.data.exams = state.data.exams.filter((ex) => ex.id !== id);
      saveData();
      document.getElementById("examModal").close();
      render();
    });

    const handleStoryFile = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        toast("Procesando foto...");
        pendingStoryDataUrl = await compressImageToDataUrl(file);
        const prev = document.getElementById("storyPreviewImg");
        prev.src = pendingStoryDataUrl;
        prev.hidden = false;
        document.getElementById("storySubmitBtn").disabled = false;
      } catch {
        toast("No se pudo cargar la foto");
      }
    };

    document.getElementById("storyCameraBtn").addEventListener("click", () => {
      document.getElementById("storyCameraInput").click();
    });
    document.getElementById("storyGalleryBtn").addEventListener("click", () => {
      document.getElementById("storyGalleryInput").click();
    });
    document.getElementById("storyCameraInput").addEventListener("change", handleStoryFile);
    document.getElementById("storyGalleryInput").addEventListener("change", handleStoryFile);

    document.getElementById("storyUploadForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!pendingStoryDataUrl) return;
      state.data.stories = pruneExpiredStories(state.data.stories);
      const newStory = {
        id: uid("st"),
        authorId: document.getElementById("storyAuthorId").value,
        imageData: pendingStoryDataUrl,
        caption: document.getElementById("storyCaption").value.trim(),
        createdAtMs: Date.now(),
      };
      state.data.stories.push(newStory);
      recordStreakUpload(newStory.authorId);
      pendingStoryDataUrl = "";
      saveData();
      uploadStoryToDrive(newStory);
      document.getElementById("storyUploadModal").close();
      render();
    });

    document.getElementById("storyViewerStage").addEventListener("click", (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      if (clickX < rect.width * 0.35) {
        if (activeStoryIndex > 0) {
          activeStoryIndex -= 1;
          renderCurrentStoryFrame();
        }
      } else {
        if (activeStoryIndex < activeStoryQueue.length - 1) {
          activeStoryIndex += 1;
          renderCurrentStoryFrame();
        } else {
          document.getElementById("storyViewModal").close();
        }
      }
    });

    document.getElementById("deleteStoryBtn").addEventListener("click", () => {
      const current = activeStoryQueue[activeStoryIndex];
      if (!current) return;
      if (state.selectedProfile !== current.authorId) return;
      if (!confirm("¿Borrar esta instantánea?")) return;
      state.data.stories = (state.data.stories || []).filter((s) => s.id !== current.id);
      activeStoryQueue = activeStoryQueue.filter((s) => s.id !== current.id);
      saveData();
      if (!activeStoryQueue.length) {
        document.getElementById("storyViewModal").close();
      } else {
        if (activeStoryIndex >= activeStoryQueue.length) activeStoryIndex = activeStoryQueue.length - 1;
        renderCurrentStoryFrame();
      }
      render();
    });

    document.getElementById("loveNotifyMode").addEventListener("change", (e) => {
      document.getElementById("loveScheduleFields").hidden = e.target.value !== "scheduled";
    });

    document.getElementById("remNotifyMode").addEventListener("change", (e) => {
      document.getElementById("remScheduleFields").hidden = e.target.value !== "scheduled";
    });

    document.getElementById("loveNoteForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = document.getElementById("loveMessage").value.trim();
      if (!msg) return;
      const notifyMode = document.getElementById("loveNotifyMode").value || "now";
      const notifyDate = notifyMode === "scheduled" ? document.getElementById("loveNotifyDate").value : "";
      const notifyTime = notifyMode === "scheduled" ? document.getElementById("loveNotifyTime").value : "";
      state.data.loveNotes = Array.isArray(state.data.loveNotes) ? state.data.loveNotes : [];
      state.data.loveNotes.push({
        id: uid("note"),
        fromProfileId: document.getElementById("loveFromId").value,
        toProfileId: document.getElementById("loveToId").value,
        message: msg,
        notifyMode,
        notifyDate,
        notifyTime,
        createdAt: new Date().toISOString().slice(0, 10),
      });
      saveData();
      document.getElementById("loveNoteModal").close();
      render();
    });

    document.getElementById("schProfileId").addEventListener("change", (e) => {
      populateScheduleSubjects(e.target.value);
    });

    document.getElementById("reminderForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("remId").value;
      const notifyMode = document.getElementById("remNotifyMode").value || "now";
      const notifyDate = notifyMode === "scheduled" ? document.getElementById("remNotifyDate").value : "";
      const notifyTime = notifyMode === "scheduled" ? document.getElementById("remNotifyTime").value : "";
      const payload = {
        id: id || uid("rem"),
        profileId: document.getElementById("remProfileId").value,
        title: document.getElementById("remTitle").value.trim(),
        date: document.getElementById("remDate").value || "",
        priority: document.getElementById("remPriority").value || "normal",
        notifyMode,
        notifyDate,
        notifyTime,
        notes: document.getElementById("remNotes").value.trim(),
        done: false,
      };
      if (!payload.title) return;
      state.data.reminders = Array.isArray(state.data.reminders) ? state.data.reminders : [];
      const idx = state.data.reminders.findIndex((r) => r.id === payload.id);
      if (idx >= 0) {
        payload.done = Boolean(state.data.reminders[idx].done);
        state.data.reminders[idx] = payload;
      } else {
        state.data.reminders.push(payload);
      }
      saveData();
      document.getElementById("reminderModal").close();
      render();
    });

    document.getElementById("deleteReminderBtn").addEventListener("click", () => {
      const id = document.getElementById("remId").value;
      if (!id) return;
      if (!confirm("¿Eliminar este recordatorio?")) return;
      state.data.reminders = (state.data.reminders || []).filter((r) => r.id !== id);
      saveData();
      document.getElementById("reminderModal").close();
      render();
    });

    document.getElementById("scheduleForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("schId").value;
      const payload = {
        id: id || uid("sch"),
        profileId: document.getElementById("schProfileId").value,
        day: Number(document.getElementById("schDay").value) || 1,
        subjectName: document.getElementById("schSubjectName").value.trim(),
        startTime: document.getElementById("schStart").value || "18:00",
        endTime: document.getElementById("schEnd").value || "20:00",
        location: document.getElementById("schLocation").value.trim(),
        notes: document.getElementById("schNotes").value.trim(),
      };
      if (!payload.subjectName) return;
      state.data.schedules = Array.isArray(state.data.schedules) ? state.data.schedules : [];
      const idx = state.data.schedules.findIndex((s) => s.id === payload.id);
      if (idx >= 0) state.data.schedules[idx] = payload;
      else state.data.schedules.push(payload);
      saveData();
      document.getElementById("scheduleModal").close();
      render();
    });

    document.getElementById("deleteScheduleBtn").addEventListener("click", () => {
      const id = document.getElementById("schId").value;
      if (!id) return;
      if (!confirm("¿Eliminar este horario?")) return;
      state.data.schedules = (state.data.schedules || []).filter((s) => s.id !== id);
      saveData();
      document.getElementById("scheduleModal").close();
      render();
    });

    document.querySelectorAll("dialog.modal").forEach((dlg) => {
      dlg.addEventListener("click", (e) => {
        if (e.target === dlg) dlg.close();
      });
    });
  };

  const init = async () => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    applyTheme(savedTheme === "light" ? "light" : "dark");
    applySyncFromUrl();
    await loadInitialData();
    if (migrateGustavoPlan2009(state.data) || migrateGustavoAccent(state.data)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    }
    state.selectedProfile = state.data.profiles[0].id;
    bindGlobalEvents();
    render();
    await pullFromRemote(false);
    connectSync();
  };

  init();
})();
