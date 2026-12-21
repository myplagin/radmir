// Karacikov Tools v10 — Cloud Web Dashboard (GitHub Pages)
(() => {
  const LS_API = "kt_api_url";
  const LS_TOKEN = "kt_device_token";
  const LS_DEV = "kt_device_id";

  let state = {
    user: null,
    stats: null,
    settings: null,
    kbEntries: [],
    ahk: {
      enabled: true,
      hotstrings_enabled: true,
      hotkeys_enabled: true,
      hotstrings: [],
      hotkeys: []
    },
    currentPage: "stats",
    pollTimer: null
  };

  // ==================== Helpers ====================
  const $ = id => document.getElementById(id);

  function getApiUrl() {
    const fromCfg = (window.KT_CONFIG && window.KT_CONFIG.API_URL || "").trim();
    const fromLs = (localStorage.getItem(LS_API) || "").trim();
    return (fromLs || fromCfg).replace(/\/+$/, "");
  }

  function getOrCreateDeviceId() {
    let dev = localStorage.getItem(LS_DEV);
    if (!dev) {
      if (crypto && crypto.randomUUID) dev = crypto.randomUUID();
      else dev = "dev-" + Math.random().toString(36).slice(2) + "-" + Date.now();
      localStorage.setItem(LS_DEV, dev);
    }
    return dev;
  }

  function getDeviceLabel() {
    const ua = navigator.userAgent || "";
    const os = /Windows/i.test(ua) ? "Windows" : /Android/i.test(ua) ? "Android" : /iPhone|iPad/i.test(ua) ? "iOS" : /Mac/i.test(ua) ? "macOS" : "PC";
    const br = /YaBrowser/i.test(ua) ? "Yandex" : /Edg/i.test(ua) ? "Edge" : /Chrome/i.test(ua) ? "Chrome" : /Firefox/i.test(ua) ? "Firefox" : /Safari/i.test(ua) ? "Safari" : "Browser";
    return `${os} • ${br}`;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtHMS(sec) {
    sec = Math.max(0, Number(sec || 0));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = Math.floor(sec % 60);
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function fmtHM(sec) {
    sec = Math.max(0, Number(sec || 0));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    return `${h}ч ${String(m).padStart(2, "0")}м`;
  }

  function fmtRelTime(unixSec) {
    if (!unixSec) return "никогда";
    const diff = Math.floor(Date.now() / 1000) - Number(unixSec);
    if (diff < 60) return "только что";
    if (diff < 3600) return `${Math.floor(diff / 60)} мин назад`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} ч назад`;
    return new Date(unixSec * 1000).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  }

  let toastTimer = null;
  function showToast(msg, type = "info") {
    const el = $("toast");
    el.textContent = msg;
    el.className = `toast ${type}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 3500);
  }

  async function api(path, options = {}) {
    const base = getApiUrl();
    if (!base) throw new Error("API URL не настроен");

    const headers = {
      "Content-Type": "application/json",
      "X-Device-Id": getOrCreateDeviceId(),
      ...(options.headers || {})
    };
    const token = localStorage.getItem(LS_TOKEN);
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const res = await fetch(base + path, { ...options, headers });
    const data = await res.json().catch(() => ({ ok: false, error: `HTTP ${res.status}` }));
    if (res.status === 401 && path !== "/api/auth/login") {
      localStorage.removeItem(LS_TOKEN);
      showAuthScreen();
      throw new Error(data.error || "Сессия истекла");
    }
    if (!res.ok || data.ok === false) {
      throw new Error(data.error || `Ошибка сервера (${res.status})`);
    }
    return data;
  }

  // ==================== API Health & Modal ====================
  async function checkApiHealth() {
    const base = getApiUrl();
    const lbl = $("api-status-label");
    if (!base) {
      lbl.textContent = "API: не подключён";
      lbl.style.color = "var(--danger)";
      $("auth-no-api").classList.remove("hidden");
      return false;
    }
    $("auth-no-api").classList.add("hidden");
    lbl.textContent = "API: проверка...";
    lbl.style.color = "var(--text-muted)";
    try {
      const r = await fetch(base + "/api/health");
      const j = await r.json();
      if (j.ok) {
        lbl.textContent = `API: подключён (база: ${j.kb_count || 0} отв.)`;
        lbl.style.color = "var(--success)";
        return true;
      }
      throw new Error();
    } catch (_) {
      lbl.textContent = "API: нет ответа от сервера";
      lbl.style.color = "var(--danger)";
      return false;
    }
  }

  $("open-api-modal-btn").addEventListener("click", () => {
    $("api-url-input").value = getApiUrl();
    $("api-modal").classList.remove("hidden");
  });
  $("close-api-modal-btn").addEventListener("click", () => $("api-modal").classList.add("hidden"));
  $("save-api-url-btn").addEventListener("click", async () => {
    const v = $("api-url-input").value.trim().replace(/\/+$/, "");
    if (!v) return showToast("Вставь ссылку на Worker", "error");
    localStorage.setItem(LS_API, v);
    $("api-modal").classList.add("hidden");
    const ok = await checkApiHealth();
    showToast(ok ? "Сервер API подключён!" : "Не удалось подключиться к этому URL", ok ? "success" : "error");
  });

  // ==================== Auth Flow (1-time per device) ====================
  function showAuthScreen() {
    clearInterval(state.pollTimer);
    $("app-shell").classList.add("hidden");
    $("auth-screen").classList.remove("hidden");
    checkApiHealth();
  }

  function showAppShell() {
    $("auth-screen").classList.add("hidden");
    $("app-shell").classList.remove("hidden");

    const u = state.user;
    $("user-nick").textContent = u.nick;
    const isFounder = u.role === "founder";
    $("user-role-badge").textContent = isFounder ? "ОСНОВАТЕЛЬ" : "АДМИН";
    $("user-role-badge").className = `badge ${isFounder ? "badge-amber" : "badge-blue"}`;
    $("user-level-lbl").textContent = `• ${u.admin_level || 2} LVL`;
    $("nav-founder").classList.toggle("hidden", !isFounder);

    switchPage("stats");
    refreshCurrentPage();

    clearInterval(state.pollTimer);
    state.pollTimer = setInterval(() => {
      if (state.currentPage === "stats") loadMyStats(true);
      else if (state.currentPage === "team") loadTeamStats();
      else if (state.currentPage === "founder") loadFounderPanel();
    }, 20000);
  }

  $("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = $("auth-error");
    errEl.classList.add("hidden");
    const btn = $("login-btn");
    btn.disabled = true;
    btn.textContent = "Вход...";
    try {
      const res = await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          nick: $("login-nick").value.trim(),
          password: $("login-pass").value,
          device_id: getOrCreateDeviceId(),
          device_label: getDeviceLabel()
        })
      });
      localStorage.setItem(LS_TOKEN, res.token);
      state.user = res.user;
      showToast(`Добро пожаловать, ${res.user.nick}! Устройство запомнено.`, "success");
      showAppShell();
    } catch (err) {
      errEl.textContent = err.message;
      errEl.classList.remove("hidden");
    } finally {
      btn.disabled = false;
      btn.textContent = "Войти в панель";
    }
  });

  $("logout-btn").addEventListener("click", async () => {
    try { await api("/api/auth/logout", { method: "POST" }); } catch (_) {}
    localStorage.removeItem(LS_TOKEN);
    state.user = null;
    showAuthScreen();
    showToast("Вы вышли с этого устройства");
  });

  // ==================== Navigation ====================
  function switchPage(page) {
    state.currentPage = page;
    document.querySelectorAll(".page-section").forEach(el => el.classList.add("hidden"));
    const target = $(`page-${page}`);
    if (target) target.classList.remove("hidden");

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.page === page);
    });
    $("sidebar").classList.remove("open");
    refreshCurrentPage();
  }

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => switchPage(btn.dataset.page));
  });
  $("mobile-menu-btn").addEventListener("click", () => $("sidebar").classList.toggle("open"));
  $("refresh-all-btn").addEventListener("click", () => {
    refreshCurrentPage();
    showToast("Данные обновлены", "success");
  });

  function refreshCurrentPage() {
    if (state.currentPage === "stats") loadMyStats();
    else if (state.currentPage === "team") loadTeamStats();
    else if (state.currentPage === "control") loadSettings();
    else if (state.currentPage === "kb") loadKb();
    else if (state.currentPage === "ahk") loadAhk();
    else if (state.currentPage === "founder") loadFounderPanel();
  }

  // ==================== PAGE 1: MY STATS ====================
  async function loadMyStats(silent = false) {
    try {
      const data = await api("/api/stats/me");
      state.stats = data;
      const t = data.today;
      const n = data.norms;

      const online = Boolean(data.online_in_game);
      $("user-game-dot").className = `dot ${online ? "dot-online" : "dot-offline"}`;
      $("user-game-status").textContent = online
        ? (data.last_server_id >= 0 ? `В игре (#${data.last_server_id})` : "В игре")
        : `Оффлайн (${fmtRelTime(data.last_plugin_seen)})`;
      $("mobile-online-badge").textContent = online ? "В игре" : "Оффлайн";
      $("mobile-online-badge").className = `badge ${online ? "badge-green" : "badge-gray"}`;

      $("st-reports").textContent = t.reports;
      const repPct = Math.min(100, Math.round((t.reports / Math.max(1, n.x1_reports)) * 100));
      $("pb-reports").style.width = repPct + "%";
      $("pb-reports").className = `progress-fill ${t.reports >= n.x1_reports ? "done" : ""}`;
      $("st-reports-sub").textContent = t.reports >= n.x2_reports
        ? `X2 выполнен! (X1: ${n.x1_reports} | X2: ${n.x2_reports})`
        : t.reports >= n.x1_reports
          ? `X1 выполнен! До X2: ${n.x2_reports - t.reports}`
          : `До X1 (${n.x1_reports}): осталось ${n.x1_reports - t.reports}`;

      $("st-jails").textContent = t.jails;
      const jailPct = Math.min(100, Math.round((t.jails / Math.max(1, n.x1_jails)) * 100));
      $("pb-jails").style.width = jailPct + "%";
      $("pb-jails").className = `progress-fill ${t.jails >= n.x1_jails ? "done" : ""}`;
      $("st-jails-sub").textContent = t.jails >= n.x2_jails
        ? `X2 выполнен! (X1: ${n.x1_jails} | X2: ${n.x2_jails})`
        : t.jails >= n.x1_jails
          ? `X1 выполнен! До X2: ${n.x2_jails - t.jails}`
          : `До X1 (${n.x1_jails}): осталось ${n.x1_jails - t.jails}`;

      $("st-online").textContent = fmtHMS(t.online_seconds);
      const onlPct = Math.min(100, Math.round((t.online_seconds / Math.max(60, n.norm_online_min * 60)) * 100));
      $("pb-online").style.width = onlPct + "%";
      $("pb-online").className = `progress-fill ${onlPct >= 100 ? "done" : ""}`;
      $("st-online-sub").textContent = `${Math.floor(t.online_seconds / 60)} / ${n.norm_online_min} мин (сессия: ${fmtHM(t.session_seconds)})`;

      const otherSum = (t.mutes || 0) + (t.kicks || 0) + (t.warns || 0) + (t.bans || 0);
      $("st-other-total").textContent = otherSum;
      $("st-other-sub").textContent = `Муты: ${t.mutes || 0} • Кики: ${t.kicks || 0} • Варны: ${t.warns || 0} • Баны: ${t.bans || 0}`;

      $("actions-count-badge").textContent = data.recent_actions.length;
      const actBody = $("recent-actions-body");
      if (!data.recent_actions.length) {
        actBody.innerHTML = `<tr><td colspan="3" style="color:var(--text-muted)">Пока нет действий — зайди в игру с KaracikovTools.asi v10</td></tr>`;
      } else {
        actBody.innerHTML = data.recent_actions.map(a => {
          const cls = a.action_type === "PM" ? "badge-green"
            : (a.action_type === "JAIL" || a.action_type === "BAN" || a.action_type === "WARN") ? "badge-red" : "badge-amber";
          return `<tr>
            <td class="mono">${esc(a.time_str)}</td>
            <td><span class="badge ${cls}">${esc(a.action_type)}</span></td>
            <td>${esc(a.summary)}</td>
          </tr>`;
        }).join("");
      }

      $("alltime-badge").textContent = `Всего реп: ${data.totals.reports || 0} • дж: ${data.totals.jails || 0}`;
      const histBody = $("history-body");
      if (!data.history.length) {
        histBody.innerHTML = `<tr><td colspan="5" style="color:var(--text-muted)">История пуста</td></tr>`;
      } else {
        histBody.innerHTML = data.history.map(h => `
          <tr>
            <td class="mono"><b>${esc(h.stat_date)}</b></td>
            <td><b>${h.reports}</b></td>
            <td>${h.jails}</td>
            <td>${h.mutes} / ${h.warns} / ${h.bans}</td>
            <td>${fmtHM(h.online_seconds)}</td>
          </tr>
        `).join("");
      }
    } catch (err) {
      if (!silent) showToast(err.message, "error");
    }
  }

  $("copy-daily-report-btn").addEventListener("click", () => {
    if (!state.stats) return;
    const t = state.stats.today;
    const n = state.stats.norms;
    const txt = `Статистика администратора ${state.user.nick} за ${t.stat_date}:\n` +
      `• Репорты (/pm): ${t.reports} / ${n.x1_reports}\n` +
      `• Джайлы: ${t.jails} / ${n.x1_jails}\n` +
      `• Муты: ${t.mutes} | Кики: ${t.kicks} | Варны: ${t.warns} | Баны: ${t.bans}\n` +
      `• Онлайн: ${fmtHMS(t.online_seconds)} (норма ${n.norm_online_min} мин)`;
    navigator.clipboard.writeText(txt).then(() => showToast("Отчёт скопирован!", "success"));
  });

  // ==================== PAGE 2: TEAM ====================
  async function loadTeamStats() {
    try {
      const data = await api("/api/stats/team");
      $("team-date-sub").textContent = `Сводка за ${data.date} (МСК)`;
      const body = $("team-table-body");
      if (!data.team.length) {
        body.innerHTML = `<tr><td colspan="8" style="color:var(--text-muted)">Нет пользователей</td></tr>`;
        return;
      }
      body.innerHTML = data.team.map((u, idx) => `
        <tr>
          <td><b>${idx + 1}</b></td>
          <td><b>${esc(u.nick)}</b> ${u.role === "founder" ? '<span class="badge badge-amber">ОСН</span>' : ""}</td>
          <td><span class="badge badge-blue">${u.admin_level} LVL</span></td>
          <td>
            <span class="dot ${u.online_in_game ? "dot-online" : "dot-offline"}"></span>
            ${u.online_in_game ? (u.last_server_id >= 0 ? `В игре (#${u.last_server_id})` : "В игре") : fmtRelTime(u.last_plugin_seen)}
          </td>
          <td><b>${u.reports}</b></td>
          <td><b>${u.jails}</b></td>
          <td>${u.mutes} / ${u.kicks} / ${u.warns} / ${u.bans}</td>
          <td>${fmtHM(u.online_seconds)}</td>
        </tr>
      `).join("");
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  // ==================== PAGE 3: REMOTE SETTINGS ====================
  const BOOL_CFG_KEYS = [
    "auto_spec_enabled", "auto_spec_skip_busy", "auto_pm_on_sp", "auto_pm_question",
    "lvl2_a_forms", "highlight_reports", "show_hint_toast", "show_hud_widget",
    "chat_notifications", "auto_learn", "add_signature"
  ];
  const NUM_CFG_KEYS = ["auto_pm_sp_delay_ms", "auto_pm_min_conf", "x1_reports", "x2_reports", "x1_jails", "norm_online_min"];
  const STR_CFG_KEYS = ["signature", "spec_reply", "form_tag"];

  async function loadSettings() {
    try {
      const data = await api("/api/settings");
      state.settings = data.settings;
      BOOL_CFG_KEYS.forEach(k => { const el = $(`cfg-${k}`); if (el) el.checked = Boolean(state.settings[k]); });
      NUM_CFG_KEYS.forEach(k => { const el = $(`cfg-${k}`); if (el) el.value = state.settings[k] ?? ""; });
      STR_CFG_KEYS.forEach(k => { const el = $(`cfg-${k}`); if (el) el.value = state.settings[k] ?? ""; });
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  $("save-settings-btn").addEventListener("click", async () => {
    const payload = { ...(state.settings || {}) };
    BOOL_CFG_KEYS.forEach(k => { const el = $(`cfg-${k}`); if (el) payload[k] = el.checked; });
    NUM_CFG_KEYS.forEach(k => { const el = $(`cfg-${k}`); if (el) payload[k] = Number(el.value || 0); });
    STR_CFG_KEYS.forEach(k => { const el = $(`cfg-${k}`); if (el) payload[k] = el.value; });
    try {
      await api("/api/settings", { method: "PUT", body: JSON.stringify({ settings: payload }) });
      showToast("Настройки сохранены — плагин в GTA применит их в течение 25 сек!", "success");
    } catch (err) {
      showToast(err.message, "error");
    }
  });

  // ==================== PAGE 4: SHARED CLOUD KB ====================
  let kbSearchTimer = null;
  async function loadKb(query = "") {
    try {
      const url = query ? `/api/kb?q=${encodeURIComponent(query)}` : "/api/kb";
      const data = await api(url);
      state.kbEntries = data.entries || [];
      $("kb-total-sub").textContent = `В облачной базе сейчас ${data.total} записей — все плагины подтягивают их автоматически`;
      $("kb-shown-badge").textContent = `Показано: ${state.kbEntries.length}`;
      const body = $("kb-table-body");
      if (!state.kbEntries.length) {
        body.innerHTML = `<tr><td colspan="4" style="color:var(--text-muted)">Записей не найдено (можешь нажать «Импорт knowledge_base.json» сверху)</td></tr>`;
        return;
      }
      body.innerHTML = state.kbEntries.map(e => `
        <tr>
          <td><b>${esc(e.question)}</b></td>
          <td>${esc(e.answer)}</td>
          <td><span class="badge badge-gray">${esc(e.added_by || "System")}</span></td>
          <td><button class="btn btn-sm btn-danger" onclick="window._delKb(${e.id})">Удалить</button></td>
        </tr>
      `).join("");
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  window._delKb = async (id) => {
    try {
      await api(`/api/kb/${id}`, { method: "DELETE" });
      showToast("Запись удалена", "success");
      loadKb($("kb-search").value.trim());
    } catch (err) { showToast(err.message, "error"); }
  };

  $("kb-search").addEventListener("input", () => {
    clearTimeout(kbSearchTimer);
    kbSearchTimer = setTimeout(() => loadKb($("kb-search").value.trim()), 250);
  });

  $("kb-add-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await api("/api/kb", {
        method: "POST",
        body: JSON.stringify({ question: $("kb-new-q").value.trim(), answer: $("kb-new-a").value.trim() })
      });
      $("kb-new-q").value = "";
      $("kb-new-a").value = "";
      showToast("Ответ добавлен в общую базу!", "success");
      loadKb($("kb-search").value.trim());
    } catch (err) { showToast(err.message, "error"); }
  });

  $("kb-json-file").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const txt = await file.text();
      const arr = JSON.parse(txt);
      if (!Array.isArray(arr)) throw new Error("Ожидается JSON массив");
      showToast(`Загружаю ${arr.length} записей...`);
      const r = await api("/api/kb/import", { method: "POST", body: JSON.stringify({ entries: arr }) });
      showToast(`Импортировано новых записей: +${r.inserted}!`, "success");
      loadKb();
    } catch (err) {
      showToast("Ошибка импорта JSON: " + err.message, "error");
    } finally {
      e.target.value = "";
    }
  });

  $("kb-export-btn").addEventListener("click", () => {
    const out = state.kbEntries.map(e => ({ question: e.question, q_norm: e.q_norm, answer: e.answer }));
    const blob = new Blob([JSON.stringify(out, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "knowledge_base.json";
    a.click();
  });

  // ==================== PAGE 5: CLOUD AHK BINDER ====================
  function vkToName(vk) {
    if (vk >= 48 && vk <= 57) return String.fromCharCode(vk);
    if (vk >= 65 && vk <= 90) return String.fromCharCode(vk);
    if (vk >= 0x70 && vk <= 0x7B) return "F" + (vk - 0x70 + 1);
    if (vk >= 0x60 && vk <= 0x69) return "Num" + (vk - 0x60);
    return "VK_" + vk.toString(16).toUpperCase();
  }

  function nameToVk(raw) {
    const s = String(raw || "").trim().toUpperCase();
    if (s.length === 1 && ((s >= "A" && s <= "Z") || (s >= "0" && s <= "9"))) return s.charCodeAt(0);
    const fm = s.match(/^F(\d{1,2})$/);
    if (fm) { const n = Number(fm[1]); if (n >= 1 && n <= 12) return 0x70 + (n - 1); }
    const nm = s.match(/^NUM(?:PAD)?(\d)$/);
    if (nm) return 0x60 + Number(nm[1]);
    return 0;
  }

  function renderAhkTables() {
    const hs = state.ahk.hotstrings || [];
    const hk = state.ahk.hotkeys || [];
    $("ahk-hs-cnt").textContent = hs.length;
    $("ahk-hk-cnt").textContent = hk.length;

    $("ahk-hs-body").innerHTML = hs.map((item, i) => `
      <tr>
        <td><span class="badge badge-green">${esc(item.trigger)}</span></td>
        <td>${esc(item.replacement)}</td>
        <td><button class="btn btn-sm btn-danger" onclick="window._delHs(${i})">&times;</button></td>
      </tr>
    `).join("") || `<tr><td colspan="3" style="color:var(--text-muted)">Нет автозамен</td></tr>`;

    $("ahk-hk-body").innerHTML = hk.map((item, i) => {
      const combo = [item.mod_ctrl ? "Ctrl" : "", item.mod_alt ? "Alt" : "", item.mod_shift ? "Shift" : "", vkToName(item.vk)].filter(Boolean).join("+");
      return `<tr>
        <td><span class="badge badge-amber">${esc(combo)}</span></td>
        <td class="mono">${esc(item.toggle_autospec ? "[Авто-спек]" : item.command)}</td>
        <td><span class="badge ${item.press_enter ? "badge-blue" : "badge-gray"}">${item.press_enter ? "Enter" : "Чат"}</span></td>
        <td><button class="btn btn-sm btn-danger" onclick="window._delHk(${i})">&times;</button></td>
      </tr>`;
    }).join("") || `<tr><td colspan="4" style="color:var(--text-muted)">Нет биндов</td></tr>`;
  }

  window._delHs = (i) => { state.ahk.hotstrings.splice(i, 1); renderAhkTables(); };
  window._delHk = (i) => { state.ahk.hotkeys.splice(i, 1); renderAhkTables(); };

  async function loadAhk() {
    try {
      const data = await api("/api/ahk");
      if (data.ahk) {
        state.ahk = data.ahk;
      } else {
        state.ahk = {
          enabled: true, hotstrings_enabled: true, hotkeys_enabled: true,
          hotstrings: [
            { trigger: "св1", replacement: "Свалка: 07:00, 11:00, 14:00, 19:00, 23:00 по МСК (/c 60).", enabled: true, add_signature: false },
            { trigger: "кт", replacement: "Контейнеры: 08:00, 12:00, 16:00, 20:00, 00:00 по МСК (/c 60).", enabled: true, add_signature: false },
            { trigger: "вод", replacement: "К сожалению, администрация не вытаскивает транспорт из воды.", enabled: true, add_signature: false },
            { trigger: "чин", replacement: "Администрация не чинит авто — вызовите механика (/c 090) или купите ремкомплект.", enabled: true, add_signature: false },
            { trigger: "домк", replacement: "Администрация не переворачивает ТС — используйте домкрат.", enabled: true, add_signature: false }
          ],
          hotkeys: [
            { name: "Телепорт авто", vk: 69, mod_alt: true, mod_ctrl: false, mod_shift: false, command: "/getcar ", press_enter: false, toggle_autospec: false, enabled: true },
            { name: "Перевернуть ТС", vk: 70, mod_alt: true, mod_ctrl: false, mod_shift: false, command: "/flip", press_enter: true, toggle_autospec: false, enabled: true },
            { name: "Починить ТС", vk: 82, mod_alt: true, mod_ctrl: false, mod_shift: false, command: "/fixcar", press_enter: true, toggle_autospec: false, enabled: true },
            { name: "Спек", vk: 49, mod_alt: true, mod_ctrl: false, mod_shift: false, command: "/sp ", press_enter: false, toggle_autospec: false, enabled: true },
            { name: "Выход из спека", vk: 50, mod_alt: true, mod_ctrl: false, mod_shift: false, command: "/spoff", press_enter: true, toggle_autospec: false, enabled: true }
          ]
        };
      }
      renderAhkTables();
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  $("ahk-hs-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.ahk.hotstrings.unshift({
      trigger: $("ahk-hs-trig").value.trim(),
      replacement: $("ahk-hs-repl").value.trim(),
      enabled: true,
      add_signature: false
    });
    $("ahk-hs-trig").value = "";
    $("ahk-hs-repl").value = "";
    renderAhkTables();
  });

  $("ahk-hk-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const vk = nameToVk($("ahk-hk-key").value);
    if (!vk) return showToast("Укажите корректную клавишу (A-Z, 0-9, F1-F12, Num0-Num9)", "error");
    state.ahk.hotkeys.unshift({
      name: $("ahk-hk-name").value.trim() || $("ahk-hk-cmd").value.trim(),
      vk,
      mod_alt: $("ahk-hk-alt").checked,
      mod_ctrl: $("ahk-hk-ctrl").checked,
      mod_shift: $("ahk-hk-shift").checked,
      command: $("ahk-hk-cmd").value,
      press_enter: $("ahk-hk-enter").checked,
      toggle_autospec: false,
      enabled: true
    });
    $("ahk-hk-name").value = "";
    $("ahk-hk-cmd").value = "";
    renderAhkTables();
  });

  $("ahk-file-input").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const buf = await file.arrayBuffer();
      let txt = new TextDecoder("utf-8").decode(buf);
      if (txt.includes("\uFFFD")) {
        txt = new TextDecoder("windows-1251").decode(buf);
      }
      const lines = txt.split(/\r?\n/);
      let nHs = 0, nHk = 0;
      const cleanSend = (s) => {
        const hasEnt = /\{enter\}|\{return\}/i.test(s);
        const text = s
          .replace(/^\s*(?:SendInput|SendPlay|SendEvent|SendRaw|Send)\s*,?\s*/i, "")
          .replace(/\{(?:F6|Enter|Return|Space|Tab|Left[^}]*|Right[^}]*|BackSpace[^}]*|BS[^}]*|Raw|Text|Sleep[^}]*)\}/gi, "")
          .trim();
        return { text, hasEnt };
      };
      for (let i = 0; i < lines.length; i++) {
        const ln = lines[i].trim();
        if (!ln || ln.startsWith(";")) continue;
        const mHs = ln.match(/^:[^:]*:([^:\s]{1,24})::(.*)$/);
        if (mHs) {
          let payload = mHs[2].trim();
          if (!payload) {
            for (let j = i + 1; j < Math.min(lines.length, i + 10); j++) {
              const sub = lines[j].trim();
              if (/^return$/i.test(sub)) break;
              if (/^send/i.test(sub)) { payload = sub; break; }
            }
          }
          const c = cleanSend(payload);
          if (c.text) {
            state.ahk.hotstrings.unshift({ trigger: mHs[1], replacement: c.text, enabled: true, add_signature: false });
            nHs++;
          }
          continue;
        }
        const mHk = ln.match(/^([!^+]*)(f1[0-2]|f[1-9]|numpad[0-9]|[a-z0-9])::(.*)$/i);
        if (mHk) {
          const vk = nameToVk(mHk[2]);
          let payload = mHk[3].trim();
          if (!payload) {
            for (let j = i + 1; j < Math.min(lines.length, i + 10); j++) {
              const sub = lines[j].trim();
              if (/^return$/i.test(sub)) break;
              if (/^send/i.test(sub)) { payload = sub; break; }
            }
          }
          const c = cleanSend(payload);
          if (vk && c.text) {
            state.ahk.hotkeys.unshift({
              name: c.text.slice(0, 26),
              vk,
              mod_alt: mHk[1].includes("!"),
              mod_ctrl: mHk[1].includes("^"),
              mod_shift: mHk[1].includes("+"),
              command: c.text,
              press_enter: c.hasEnt,
              toggle_autospec: false,
              enabled: true
            });
            nHk++;
          }
        }
      }
      renderAhkTables();
      showToast(`Из .ahk загружено: +${nHs} автозамен, +${nHk} биндов! Нажми «Сохранить AHK в игру».`, "success");
    } catch (err) {
      showToast("Ошибка чтения .ahk: " + err.message, "error");
    } finally {
      e.target.value = "";
    }
  });

  $("ahk-save-btn").addEventListener("click", async () => {
    try {
      await api("/api/ahk", { method: "PUT", body: JSON.stringify({ ahk: state.ahk }) });
      showToast("AHK сохранён в облако — обновится в игре за 25 сек!", "success");
    } catch (err) {
      showToast(err.message, "error");
    }
  });

  // ==================== PAGE 6: FOUNDER WHITELIST & SECURITY ====================
  async function loadFounderPanel() {
    if (!state.user || state.user.role !== "founder") return;
    try {
      const [uRes, sRes, lRes] = await Promise.all([
        api("/api/founder/users"),
        api("/api/founder/sessions"),
        api("/api/founder/logs")
      ]);

      const users = uRes.users || [];
      $("fu-count-badge").textContent = `${users.length} админов`;

      $("founder-users-body").innerHTML = users.map(u => {
        const isFounder = u.role === "founder";
        const hwidText = u.hwid ? `<span class="mono" title="${esc(u.hwid)}">${esc(u.hwid.slice(0, 10))}...</span>` : `<span style="color:var(--text-muted)">Не привязан</span>`;
        return `<tr>
          <td>
            <b>${esc(u.nick)}</b>
            ${u.note ? `<div style="font-size:11.5px;color:var(--text-muted)">${esc(u.note)}</div>` : ""}
          </td>
          <td><span class="badge ${isFounder ? "badge-amber" : "badge-blue"}">${isFounder ? "ОСНОВАТЕЛЬ" : u.admin_level + " LVL"}</span></td>
          <td>
            <span class="dot ${u.online_in_game ? "dot-online" : "dot-offline"}"></span>
            ${u.online_in_game ? "В игре" : fmtRelTime(u.last_plugin_seen)}
          </td>
          <td>Реп: <b>${u.today_reports}</b> • Дж: <b>${u.today_jails}</b></td>
          <td>
            ${hwidText}
            ${u.hwid ? `<button class="btn btn-sm" style="margin-left:6px;" onclick="window._resetHwid(${u.id}, '${esc(u.nick)}')">Сброс</button>` : ""}
          </td>
          <td>${u.expires_at ? esc(u.expires_at) : "Навсегда"}</td>
          <td><span class="badge ${u.active ? "badge-green" : "badge-red"}">${u.active ? "Активен" : "Отключён"}</span></td>
          <td>
            <div class="row-flex" style="gap:5px;">
              ${!isFounder ? `<button class="btn btn-sm ${u.active ? "btn-warning" : "btn-success"}" onclick="window._toggleUser(${u.id}, ${u.active ? 0 : 1})">${u.active ? "Выкл" : "Вкл"}</button>` : ""}
              <button class="btn btn-sm" onclick="window._changePass(${u.id}, '${esc(u.nick)}')">Пароль</button>
              ${!isFounder ? `<button class="btn btn-sm btn-danger" onclick="window._delUser(${u.id}, '${esc(u.nick)}')">Удал.</button>` : ""}
            </div>
          </td>
        </tr>`;
      }).join("");

      $("founder-sessions-body").innerHTML = (sRes.sessions || []).map(s => `
        <tr>
          <td><b>${esc(s.nick)}</b></td>
          <td>${esc(s.device_label || "Browser")}</td>
          <td>${fmtRelTime(s.last_used_at)}</td>
          <td><button class="btn btn-sm btn-danger" onclick="window._revokeSess('${esc(s.token)}')">Сбросить</button></td>
        </tr>
      `).join("") || `<tr><td colspan="4" style="color:var(--text-muted)">Нет активных сессий</td></tr>`;

      $("founder-logs-body").innerHTML = (lRes.logs || []).map(l => {
        const cls = l.event_type === "PLUGIN_DENY" || l.event_type === "WEB_FAIL" ? "badge-red"
          : l.event_type === "PLUGIN_ALLOW" ? "badge-green" : "badge-blue";
        return `<tr>
          <td><span class="badge ${cls}">${esc(l.event_type)}</span></td>
          <td><b>${esc(l.nick)}</b></td>
          <td>${esc(l.details)}</td>
          <td>${fmtRelTime(l.created_at)}</td>
        </tr>`;
      }).join("") || `<tr><td colspan="4" style="color:var(--text-muted)">Журнал пуст</td></tr>`;
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  $("founder-add-user-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await api("/api/founder/users", {
        method: "POST",
        body: JSON.stringify({
          nick: $("fu-nick").value.trim(),
          password: $("fu-pass").value.trim(),
          admin_level: Number($("fu-level").value),
          expires_at: $("fu-expires").value,
          hwid_lock: $("fu-hwid-lock").checked,
          note: $("fu-note").value.trim()
        })
      });
      $("fu-nick").value = "";
      $("fu-pass").value = "";
      $("fu-note").value = "";
      showToast("Администратор добавлен в вайтлист!", "success");
      loadFounderPanel();
    } catch (err) { showToast(err.message, "error"); }
  });

  window._toggleUser = async (id, nextActive) => {
    try {
      await api(`/api/founder/users/${id}`, { method: "PATCH", body: JSON.stringify({ active: Boolean(nextActive) }) });
      showToast(nextActive ? "Доступ включён" : "Доступ отключён — плагин заблокируется при ближайшей проверке", "success");
      loadFounderPanel();
    } catch (err) { showToast(err.message, "error"); }
  };

  window._resetHwid = async (id, nick) => {
    try {
      await api(`/api/founder/users/${id}`, { method: "PATCH", body: JSON.stringify({ reset_hwid: true }) });
      showToast(`HWID для ${nick} сброшен — привяжется к новому ПК при входе`, "success");
      loadFounderPanel();
    } catch (err) { showToast(err.message, "error"); }
  };

  window._changePass = async (id, nick) => {
    const np = prompt(`Новый пароль для ${nick}:`);
    if (!np || !np.trim()) return;
    try {
      await api(`/api/founder/users/${id}`, { method: "PATCH", body: JSON.stringify({ password: np.trim() }) });
      showToast(`Пароль для ${nick} обновлён`, "success");
    } catch (err) { showToast(err.message, "error"); }
  };

  window._delUser = async (id, nick) => {
    if (!confirm(`Удалить ${nick} из вайтлиста? Плагин перестанет у него работать.`)) return;
    try {
      await api(`/api/founder/users/${id}`, { method: "DELETE" });
      showToast(`Пользователь ${nick} удалён`, "success");
      loadFounderPanel();
    } catch (err) { showToast(err.message, "error"); }
  };

  window._revokeSess = async (tok) => {
    try {
      await api(`/api/founder/sessions/${tok}`, { method: "DELETE" });
      showToast("Сессия устройства сброшена", "success");
      loadFounderPanel();
    } catch (err) { showToast(err.message, "error"); }
  };

  // ==================== Auto-Login on Page Load (1-time per device!) ====================
  async function boot() {
    getOrCreateDeviceId();
    const token = localStorage.getItem(LS_TOKEN);
    const base = getApiUrl();
    if (token && base) {
      try {
        const res = await api("/api/auth/me");
        state.user = res.user;
        showAppShell();
        return;
      } catch (_) {
        localStorage.removeItem(LS_TOKEN);
      }
    }
    showAuthScreen();
  }

  boot();
})();
