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
      pack_version: 11,
      hotstrings: [],
      hotkeys: []
    },
    punishments: null,
    punTab: "top",
    punEditIdx: -1,
    tplEditIdx: -1,
    kbEditId: 0,
    ahkEditHsIdx: -1,
    ahkEditHkIdx: -1,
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
    else if (state.currentPage === "punishments") loadPunishments();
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
    "chat_notifications", "auto_learn", "add_signature", "ru_cmd_autocorrect",
    "sign_spec_reply", "capt_show_hud"
  ];
  const NUM_CFG_KEYS = [
    "auto_pm_sp_delay_ms", "auto_pm_min_conf", "x1_reports", "x2_reports",
    "x1_jails", "x2_jails", "norm_online_min",
    "az_my_tp_row", "az_zone_row", "az_delay_ms",
    "capt_default_mode", "capt_duration_min"
  ];
  const STR_CFG_KEYS = ["signature", "spec_reply", "form_tag", "capt_band1", "capt_band2"];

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

  // ==================== PAGE 3.5: FLEXIBLE PUNISHMENTS & TEMPLATES CONFIGURATOR (v11.1) ====================
  const PUN_CAT_NAMES = {
    0: "Чаты (3.1–3.18)",
    1: "RP процесс (4.1–4.14)",
    2: "Общие / Акк (1–2)",
    3: "Гос. фракции",
    4: "Криминал / Захваты",
    5: "КПЗ / Снятие"
  };

  function cloneDefaultsPunishments() {
    const d = (window.KT_DEFAULTS && window.KT_DEFAULTS.punishments) || { top: [], capt: [], all: [], quick_templates: [] };
    return JSON.parse(JSON.stringify(d));
  }

  function cloneDefaultsAhk() {
    const d = (window.KT_DEFAULTS && window.KT_DEFAULTS.ahk) || { enabled: true, hotstrings_enabled: true, hotkeys_enabled: true, pack_version: 11, hotstrings: [], hotkeys: [] };
    return JSON.parse(JSON.stringify(d));
  }

  function formatPunPreview(tpl, baseTime) {
    let out = String(tpl || "");
    const idRaw = ($("pun-prev-id")?.value || "").trim();
    const half = Boolean($("pun-prev-half")?.checked);
    const lvl2 = Boolean($("pun-prev-lvl2")?.checked);
    const offline = Boolean($("pun-prev-off")?.checked);
    const formTag = (state.settings && state.settings.form_tag) ? state.settings.form_tag : "Karacikov";

    const isUn = out.startsWith("/un") || out.startsWith("/v_un");
    if (offline && !isUn) {
      if (out.startsWith("/jail ")) out = "/offjail " + out.slice(6);
      else if (out.startsWith("/mute ")) out = "/offmute " + out.slice(6);
      else if (out.startsWith("/warn ")) out = "/offwarn " + out.slice(6);
      else if (out.startsWith("/ban ")) out = "/offban " + out.slice(5);
    }

    const id = idRaw || (offline ? "Nick_Name" : "ID");
    out = out.replace(/\{id\}/g, id);
    if (out.includes("{t}")) {
      let t = Number(baseTime || 0);
      if (half && t > 1) t = Math.max(1, Math.floor(t / 2));
      out = out.replace(/\{t\}/g, String(t));
    }
    const needsHigher = /^\/(warn|ban|sban|offwarn|offban|offjail|offmute)\s/.test(out);
    if (lvl2 && needsHigher) {
      out = `/a ${out}${formTag ? " // " + formTag : ""}`;
    }
    return out;
  }

  function updatePunPreviewFromForm() {
    const cmd = $("pun-f-cmd")?.value?.trim() || "/jail {id} {t} DM (4.1)";
    const t = Number($("pun-f-time")?.value || 120);
    const box = $("pun-prev-out");
    if (box) box.textContent = formatPunPreview(cmd, t);
  }

  function resetPunForm() {
    state.punEditIdx = -1;
    $("pun-edit-banner").classList.add("hidden");
    $("pun-submit-btn").textContent = "+ Добавить кнопку";
    $("pun-f-label").value = "";
    $("pun-f-group").value = state.punTab === "top" ? "Топ частых" : (state.punTab === "capt" ? "Капт" : "");
    $("pun-f-time").value = "120";
    $("pun-f-cmd").value = "";
    $("pun-f-code").value = "";
    $("pun-f-desc").value = "";
    updatePunPreviewFromForm();
  }

  function resetTplForm() {
    state.tplEditIdx = -1;
    $("tpl-edit-banner").classList.add("hidden");
    $("tpl-submit-btn").textContent = "+ Добавить шаблон";
    $("tpl-f-label").value = "";
    $("tpl-f-text").value = "";
  }

  function renderPunishmentsUI() {
    if (!state.punishments) state.punishments = cloneDefaultsPunishments();
    const p = state.punishments;
    $("pun-cnt-top").textContent = (p.top || []).length;
    $("pun-cnt-capt").textContent = (p.capt || []).length;
    $("pun-cnt-all").textContent = (p.all || []).length;
    $("pun-cnt-tpl").textContent = (p.quick_templates || []).length;

    const isTpl = (state.punTab === "quick_templates");
    $("pun-editor-card").classList.toggle("hidden", isTpl);
    $("tpl-editor-card").classList.toggle("hidden", !isTpl);
    $("pun-cat-filter").classList.toggle("hidden", state.punTab !== "all");

    const flt = ($("pun-search").value || "").trim().toLowerCase();
    const catFlt = Number($("pun-cat-filter").value);
    const thead = $("pun-table-head");
    const tbody = $("pun-table-body");

    if (isTpl) {
      thead.innerHTML = `<tr><th style="width:160px;">Кнопка</th><th>Текст ответа (/pm)</th><th style="width:185px;">Действия</th></tr>`;
      const arr = p.quick_templates || [];
      const rows = [];
      arr.forEach((item, idx) => {
        if (flt && !(item.label + " " + item.text).toLowerCase().includes(flt)) return;
        rows.push(`
          <tr>
            <td><span class="badge badge-blue">${esc(item.label)}</span></td>
            <td>${esc(item.text)}</td>
            <td>
              <div class="actions-cell">
                <button class="btn btn-sm" title="Вверх" onclick="window._movePun(${idx}, -1)">&#9650;</button>
                <button class="btn btn-sm" title="Вниз" onclick="window._movePun(${idx}, 1)">&#9660;</button>
                <button class="btn btn-sm btn-soft" onclick="window._editTpl(${idx})">&#9998;</button>
                <button class="btn btn-sm btn-danger" onclick="window._delPun(${idx})">&times;</button>
              </div>
            </td>
          </tr>
        `);
      });
      $("pun-shown-badge").textContent = `${rows.length} шт.`;
      tbody.innerHTML = rows.join("") || `<tr><td colspan="3" style="color:var(--text-muted)">Шаблонов не найдено</td></tr>`;
      return;
    }

    thead.innerHTML = `<tr><th>Кнопка и группа</th><th>Итоговая команда (превью)</th><th style="width:86px;">Срок</th><th style="width:185px;">Действия</th></tr>`;
    const arr = p[state.punTab] || [];
    const rows = [];
    arr.forEach((item, idx) => {
      if (state.punTab === "all" && catFlt >= 0 && Number(item.category) !== catFlt) return;
      const hay = `${item.label} ${item.cmd_template} ${item.rule_code} ${item.group} ${item.desc}`.toLowerCase();
      if (flt && !hay.includes(flt)) return;
      const preview = formatPunPreview(item.cmd_template, item.default_time);
      const isDanger = /^\/(warn|ban|sban|offwarn|offban)\s/.test(item.cmd_template || "");
      const isSuccess = /^\/(un|v_un)/.test(item.cmd_template || "");
      const badgeCls = isSuccess ? "badge-green" : (isDanger ? "badge-red" : "badge-amber");
      const timeBadge = Number(item.default_time) > 0 ? `<span class="badge badge-blue">${item.default_time} мин</span>` : `<span class="badge badge-gray">—</span>`;
      rows.push(`
        <tr>
          <td>
            <div style="font-weight:700;">${esc(item.label)}</div>
            <div style="font-size:12px; color:var(--text-muted);">
              ${item.rule_code ? `<span class="badge ${badgeCls}" style="margin-right:4px;">п. ${esc(item.rule_code)}</span>` : ""}
              ${esc(PUN_CAT_NAMES[item.category] || "")}${item.group ? " • " + esc(item.group) : ""}
            </div>
          </td>
          <td>
            <div class="mono" style="color:#1644a8;">${esc(preview)}</div>
            ${item.desc ? `<div style="font-size:12px; color:var(--text-muted);">${esc(item.desc)}</div>` : ""}
          </td>
          <td>${timeBadge}</td>
          <td>
            <div class="actions-cell">
              <button class="btn btn-sm" title="Вверх" onclick="window._movePun(${idx}, -1)">&#9650;</button>
              <button class="btn btn-sm" title="Вниз" onclick="window._movePun(${idx}, 1)">&#9660;</button>
              <button class="btn btn-sm btn-soft" title="Редактировать" onclick="window._editPun(${idx})">&#9998;</button>
              <button class="btn btn-sm btn-danger" title="Удалить" onclick="window._delPun(${idx})">&times;</button>
            </div>
          </td>
        </tr>
      `);
    });
    $("pun-shown-badge").textContent = `${rows.length} шт.`;
    tbody.innerHTML = rows.join("") || `<tr><td colspan="4" style="color:var(--text-muted)">Ничего не найдено</td></tr>`;
    updatePunPreviewFromForm();
  }

  window._movePun = (idx, dir) => {
    const arr = state.punishments?.[state.punTab];
    if (!arr) return;
    const ni = idx + dir;
    if (ni < 0 || ni >= arr.length) return;
    [arr[idx], arr[ni]] = [arr[ni], arr[idx]];
    renderPunishmentsUI();
  };

  window._delPun = (idx) => {
    const arr = state.punishments?.[state.punTab];
    if (!arr) return;
    arr.splice(idx, 1);
    if (state.punTab === "quick_templates") resetTplForm();
    else resetPunForm();
    renderPunishmentsUI();
  };

  window._editPun = (idx) => {
    const item = state.punishments?.[state.punTab]?.[idx];
    if (!item) return;
    state.punEditIdx = idx;
    $("pun-edit-banner").classList.remove("hidden");
    $("pun-edit-banner-text").textContent = `Редактирование: ${item.label}`;
    $("pun-submit-btn").textContent = "Сохранить изменения";
    $("pun-f-label").value = item.label || "";
    $("pun-f-cat").value = String(item.category ?? 1);
    $("pun-f-group").value = item.group || "";
    $("pun-f-time").value = String(item.default_time ?? 0);
    $("pun-f-cmd").value = item.cmd_template || "";
    $("pun-f-code").value = item.rule_code || "";
    $("pun-f-desc").value = item.desc || "";
    updatePunPreviewFromForm();
    $("pun-editor-card").scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  window._editTpl = (idx) => {
    const item = state.punishments?.quick_templates?.[idx];
    if (!item) return;
    state.tplEditIdx = idx;
    $("tpl-edit-banner").classList.remove("hidden");
    $("tpl-edit-banner-text").textContent = `Редактирование шаблона: ${item.label}`;
    $("tpl-submit-btn").textContent = "Сохранить шаблон";
    $("tpl-f-label").value = item.label || "";
    $("tpl-f-text").value = item.text || "";
  };

  async function loadPunishments() {
    try {
      const data = await api("/api/punishments");
      if (data.punishments && (Array.isArray(data.punishments.all) || Array.isArray(data.punishments.top))) {
        const def = cloneDefaultsPunishments();
        state.punishments = {
          top: Array.isArray(data.punishments.top) ? data.punishments.top : def.top,
          capt: Array.isArray(data.punishments.capt) ? data.punishments.capt : def.capt,
          all: Array.isArray(data.punishments.all) ? data.punishments.all : def.all,
          quick_templates: Array.isArray(data.punishments.quick_templates) ? data.punishments.quick_templates : def.quick_templates
        };
      } else {
        state.punishments = cloneDefaultsPunishments();
      }
      renderPunishmentsUI();
    } catch (err) {
      if (!state.punishments) state.punishments = cloneDefaultsPunishments();
      renderPunishmentsUI();
      showToast(err.message, "error");
    }
  }

  document.querySelectorAll("[data-pun-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.punTab = btn.dataset.punTab;
      document.querySelectorAll("[data-pun-tab]").forEach(b => b.classList.toggle("active", b === btn));
      resetPunForm();
      resetTplForm();
      renderPunishmentsUI();
    });
  });

  ["pun-prev-id", "pun-prev-half", "pun-prev-lvl2", "pun-prev-off"].forEach(id => {
    $(id).addEventListener("input", renderPunishmentsUI);
    $(id).addEventListener("change", renderPunishmentsUI);
  });
  ["pun-f-cmd", "pun-f-time"].forEach(id => $(id).addEventListener("input", updatePunPreviewFromForm));
  $("pun-search").addEventListener("input", renderPunishmentsUI);
  $("pun-cat-filter").addEventListener("change", renderPunishmentsUI);
  $("pun-cancel-edit-btn").addEventListener("click", resetPunForm);
  $("tpl-cancel-edit-btn").addEventListener("click", resetTplForm);

  $("pun-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!state.punishments) state.punishments = cloneDefaultsPunishments();
    const entry = {
      category: Number($("pun-f-cat").value || 1),
      group: $("pun-f-group").value.trim() || (state.punTab === "top" ? "Топ частых" : (state.punTab === "capt" ? "Капт" : "Свои")),
      label: $("pun-f-label").value.trim(),
      cmd_template: $("pun-f-cmd").value.trim(),
      default_time: Math.max(0, Number($("pun-f-time").value || 0)),
      rule_code: $("pun-f-code").value.trim(),
      desc: $("pun-f-desc").value.trim()
    };
    if (!entry.label || !entry.cmd_template) return;
    const arr = state.punishments[state.punTab];
    if (state.punEditIdx >= 0 && state.punEditIdx < arr.length) {
      arr[state.punEditIdx] = entry;
      showToast("Пункт наказания обновлён (нажми «Сохранить в игру»)", "success");
    } else {
      arr.unshift(entry);
      showToast("Кнопка добавлена (нажми «Сохранить в игру»)", "success");
    }
    resetPunForm();
    renderPunishmentsUI();
  });

  $("tpl-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!state.punishments) state.punishments = cloneDefaultsPunishments();
    const entry = {
      label: $("tpl-f-label").value.trim(),
      text: $("tpl-f-text").value.trim()
    };
    if (!entry.label || !entry.text) return;
    const arr = state.punishments.quick_templates;
    if (state.tplEditIdx >= 0 && state.tplEditIdx < arr.length) {
      arr[state.tplEditIdx] = entry;
      showToast("Шаблон обновлён (нажми «Сохранить в игру»)", "success");
    } else {
      arr.unshift(entry);
      showToast("Шаблон добавлен (нажми «Сохранить в игру»)", "success");
    }
    resetTplForm();
    renderPunishmentsUI();
  });

  $("pun-save-btn").addEventListener("click", async () => {
    try {
      await api("/api/punishments", { method: "PUT", body: JSON.stringify({ punishments: state.punishments }) });
      showToast("Наказания и шаблоны сохранены — обновятся в GTA за 25 сек!", "success");
    } catch (err) {
      showToast(err.message, "error");
    }
  });

  $("pun-reset-btn").addEventListener("click", () => {
    if (!confirm("Сбросить все наказания, капт-кнопки и шаблоны на стандартные средние v11?")) return;
    state.punishments = cloneDefaultsPunishments();
    resetPunForm();
    resetTplForm();
    renderPunishmentsUI();
    showToast("Сброшено на средние v11! Нажми «Сохранить в игру».", "info");
  });

  $("pun-export-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.punishments || cloneDefaultsPunishments(), null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "KaracikovPunishments.json";
    a.click();
  });

  $("pun-import-file").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const obj = JSON.parse(await file.text());
      const def = cloneDefaultsPunishments();
      state.punishments = {
        top: Array.isArray(obj.top) ? obj.top : def.top,
        capt: Array.isArray(obj.capt) ? obj.capt : def.capt,
        all: Array.isArray(obj.all) ? obj.all : def.all,
        quick_templates: Array.isArray(obj.quick_templates) ? obj.quick_templates : def.quick_templates
      };
      renderPunishmentsUI();
      showToast("Импортировано! Нажми «Сохранить в игру».", "success");
    } catch (err) {
      showToast("Ошибка JSON: " + err.message, "error");
    } finally {
      e.target.value = "";
    }
  });

  // ==================== PAGE 4: SHARED CLOUD KB (with Inline Edit & Junk Cleaner!) ====================
  let kbSearchTimer = null;

  function resetKbForm() {
    state.kbEditId = 0;
    $("kb-edit-banner").classList.add("hidden");
    $("kb-submit-btn").textContent = "+ Добавить в базу";
    $("kb-new-q").value = "";
    $("kb-new-a").value = "";
  }

  async function loadKb(query = "") {
    try {
      const url = query ? `/api/kb?q=${encodeURIComponent(query)}` : "/api/kb";
      const data = await api(url);
      state.kbEntries = data.entries || [];
      $("kb-total-sub").textContent = `В облачной базе сейчас ${data.total} записей — все плагины подтягивают их через умное слияние`;
      $("kb-shown-badge").textContent = `Показано: ${state.kbEntries.length}`;
      const body = $("kb-table-body");
      if (!state.kbEntries.length) {
        body.innerHTML = `<tr><td colspan="4" style="color:var(--text-muted)">Записей не найдено</td></tr>`;
        return;
      }
      body.innerHTML = state.kbEntries.map(e => `
        <tr>
          <td><b>${esc(e.question)}</b></td>
          <td>${esc(e.answer)}</td>
          <td><span class="badge badge-gray">${esc(e.added_by || "System")}</span></td>
          <td>
            <div class="actions-cell">
              <button class="btn btn-sm btn-soft" onclick="window._editKb(${e.id})">&#9998;</button>
              <button class="btn btn-sm btn-danger" onclick="window._delKb(${e.id})">&times;</button>
            </div>
          </td>
        </tr>
      `).join("");
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  window._editKb = (id) => {
    const e = state.kbEntries.find(x => x.id === id);
    if (!e) return;
    state.kbEditId = id;
    $("kb-edit-banner").classList.remove("hidden");
    $("kb-edit-banner-text").textContent = `Редактирование записи #${id}`;
    $("kb-submit-btn").textContent = "Сохранить правку";
    $("kb-new-q").value = e.question || "";
    $("kb-new-a").value = e.answer || "";
    $("kb-new-q").focus();
  };

  window._delKb = async (id) => {
    try {
      await api(`/api/kb/${id}`, { method: "DELETE" });
      if (state.kbEditId === id) resetKbForm();
      showToast("Запись удалена", "success");
      loadKb($("kb-search").value.trim());
    } catch (err) { showToast(err.message, "error"); }
  };

  $("kb-cancel-edit-btn").addEventListener("click", resetKbForm);

  $("kb-search").addEventListener("input", () => {
    clearTimeout(kbSearchTimer);
    kbSearchTimer = setTimeout(() => loadKb($("kb-search").value.trim()), 250);
  });

  $("kb-add-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = $("kb-new-q").value.trim();
    const a = $("kb-new-a").value.trim();
    if (!q || !a) return;
    try {
      if (state.kbEditId > 0) {
        await api(`/api/kb/${state.kbEditId}`, { method: "PUT", body: JSON.stringify({ question: q, answer: a }) });
        showToast("Запись в базе обновлена!", "success");
      } else {
        await api("/api/kb", { method: "POST", body: JSON.stringify({ question: q, answer: a }) });
        showToast("Ответ добавлен в общую базу!", "success");
      }
      resetKbForm();
      loadKb($("kb-search").value.trim());
    } catch (err) { showToast(err.message, "error"); }
  });

  $("kb-clean-btn").addEventListener("click", async () => {
    try {
      const r = await api("/api/kb/clean", { method: "POST" });
      showToast(`Облачная база очищена: удалено ${r.removed} мусора/дублей, почищено ${r.sanitized}!`, "success");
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

  // ==================== PAGE 5: CLOUD AHK BINDER (with Search, Full Edit & 140+ Pack!) ====================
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

  function resetAhkHsForm() {
    state.ahkEditHsIdx = -1;
    $("ahk-hs-edit-banner").classList.add("hidden");
    $("ahk-hs-submit").textContent = "+";
    $("ahk-hs-trig").value = "";
    $("ahk-hs-repl").value = "";
    $("ahk-hs-sig").checked = false;
  }

  function resetAhkHkForm() {
    state.ahkEditHkIdx = -1;
    $("ahk-hk-edit-banner").classList.add("hidden");
    $("ahk-hk-submit").textContent = "+";
    $("ahk-hk-name").value = "";
    $("ahk-hk-cmd").value = "";
    $("ahk-hk-key").value = "";
    $("ahk-hk-alt").checked = true;
    $("ahk-hk-ctrl").checked = false;
    $("ahk-hk-shift").checked = false;
    $("ahk-hk-enter").checked = false;
  }

  function renderAhkTables() {
    const hs = state.ahk.hotstrings || [];
    const hk = state.ahk.hotkeys || [];
    const hsFlt = ($("ahk-hs-search")?.value || "").trim().toLowerCase();
    $("ahk-hs-cnt").textContent = hs.length;
    $("ahk-hk-cnt").textContent = hk.length;

    const hsRows = [];
    hs.forEach((item, i) => {
      if (hsFlt && !(item.trigger + " " + item.replacement).toLowerCase().includes(hsFlt)) return;
      hsRows.push(`
        <tr>
          <td>
            <span class="badge badge-green">${esc(item.trigger)}</span>
            ${item.add_signature ? `<span class="badge badge-blue" style="margin-left:3px;">+подп</span>` : ""}
          </td>
          <td>${esc(item.replacement)}</td>
          <td>
            <div class="actions-cell">
              <button class="btn btn-sm btn-soft" onclick="window._editHs(${i})">&#9998;</button>
              <button class="btn btn-sm btn-danger" onclick="window._delHs(${i})">&times;</button>
            </div>
          </td>
        </tr>
      `);
    });
    $("ahk-hs-body").innerHTML = hsRows.join("") || `<tr><td colspan="3" style="color:var(--text-muted)">Нет автозамен</td></tr>`;

    $("ahk-hk-body").innerHTML = hk.map((item, i) => {
      const combo = [item.mod_ctrl ? "Ctrl" : "", item.mod_alt ? "Alt" : "", item.mod_shift ? "Shift" : "", vkToName(item.vk)].filter(Boolean).join("+");
      const cmdLabel = item.toggle_autospec ? "[Авто-спек Вкл/Выкл]"
                     : item.unlock_autospec ? "[Авто-спек Свободен]"
                     : item.teleport_az     ? "[/az -> Админ-зона]"
                     : item.command;
      return `<tr>
        <td><span class="badge badge-amber">${esc(combo)}</span></td>
        <td class="mono">${esc(cmdLabel)}</td>
        <td><span class="badge ${item.press_enter ? "badge-blue" : "badge-gray"}">${item.press_enter ? "Enter" : "Чат"}</span></td>
        <td>
          <div class="actions-cell">
            <button class="btn btn-sm btn-soft" onclick="window._editHk(${i})">&#9998;</button>
            <button class="btn btn-sm btn-danger" onclick="window._delHk(${i})">&times;</button>
          </div>
        </td>
      </tr>`;
    }).join("") || `<tr><td colspan="4" style="color:var(--text-muted)">Нет биндов</td></tr>`;
  }

  window._editHs = (i) => {
    const item = state.ahk.hotstrings[i];
    if (!item) return;
    state.ahkEditHsIdx = i;
    $("ahk-hs-edit-banner").classList.remove("hidden");
    $("ahk-hs-edit-text").textContent = `Редактирование «${item.trigger}»`;
    $("ahk-hs-submit").textContent = "Ок";
    $("ahk-hs-trig").value = item.trigger;
    $("ahk-hs-repl").value = item.replacement;
    $("ahk-hs-sig").checked = Boolean(item.add_signature);
    $("ahk-hs-repl").focus();
  };

  window._editHk = (i) => {
    const item = state.ahk.hotkeys[i];
    if (!item) return;
    state.ahkEditHkIdx = i;
    $("ahk-hk-edit-banner").classList.remove("hidden");
    $("ahk-hk-edit-text").textContent = `Редактирование «${item.name || item.command}»`;
    $("ahk-hk-submit").textContent = "Ок";
    $("ahk-hk-name").value = item.name || "";
    $("ahk-hk-cmd").value = item.command || "";
    $("ahk-hk-key").value = vkToName(item.vk);
    $("ahk-hk-alt").checked = Boolean(item.mod_alt);
    $("ahk-hk-ctrl").checked = Boolean(item.mod_ctrl);
    $("ahk-hk-shift").checked = Boolean(item.mod_shift);
    $("ahk-hk-enter").checked = Boolean(item.press_enter);
  };

  window._delHs = (i) => { state.ahk.hotstrings.splice(i, 1); resetAhkHsForm(); renderAhkTables(); };
  window._delHk = (i) => { state.ahk.hotkeys.splice(i, 1); resetAhkHkForm(); renderAhkTables(); };

  $("ahk-hs-cancel-btn").addEventListener("click", resetAhkHsForm);
  $("ahk-hk-cancel-btn").addEventListener("click", resetAhkHkForm);
  $("ahk-hs-search").addEventListener("input", renderAhkTables);

  $("ahk-load-pack-btn").addEventListener("click", () => {
    const def = cloneDefaultsAhk();
    let addedHs = 0, addedHk = 0;
    const exTrig = new Set((state.ahk.hotstrings || []).map(x => String(x.trigger || "").toLowerCase()));
    def.hotstrings.forEach(item => {
      if (!exTrig.has(item.trigger.toLowerCase())) {
        state.ahk.hotstrings.push(item);
        exTrig.add(item.trigger.toLowerCase());
        addedHs++;
      }
    });
    def.hotkeys.forEach(item => {
      const exists = (state.ahk.hotkeys || []).some(h => h.vk === item.vk && !!h.mod_alt === !!item.mod_alt && !!h.mod_ctrl === !!item.mod_ctrl && !!h.mod_shift === !!item.mod_shift);
      if (!exists) {
        state.ahk.hotkeys.push(item);
        addedHk++;
      }
    });
    renderAhkTables();
    showToast(addedHs || addedHk ? `Догружено: +${addedHs} автозамен, +${addedHk} биндов! Нажми «Сохранить AHK в игру».` : "Весь пак 140+ AHK уже загружен!", "success");
  });

  async function loadAhk() {
    try {
      const data = await api("/api/ahk");
      if (data.ahk && (Array.isArray(data.ahk.hotstrings) || Array.isArray(data.ahk.hotkeys))) {
        state.ahk = data.ahk;
      } else {
        state.ahk = cloneDefaultsAhk();
      }
      renderAhkTables();
    } catch (err) {
      if (!state.ahk.hotstrings.length) state.ahk = cloneDefaultsAhk();
      renderAhkTables();
      showToast(err.message, "error");
    }
  }

  $("ahk-hs-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const entry = {
      trigger: $("ahk-hs-trig").value.trim(),
      replacement: $("ahk-hs-repl").value.trim(),
      enabled: true,
      add_signature: Boolean($("ahk-hs-sig").checked)
    };
    if (!entry.trigger || !entry.replacement) return;
    if (state.ahkEditHsIdx >= 0 && state.ahkEditHsIdx < state.ahk.hotstrings.length) {
      state.ahk.hotstrings[state.ahkEditHsIdx] = entry;
      showToast("Автозамена изменена (нажми «Сохранить AHK в игру»)", "success");
    } else {
      state.ahk.hotstrings.unshift(entry);
    }
    resetAhkHsForm();
    renderAhkTables();
  });

  $("ahk-hk-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const vk = nameToVk($("ahk-hk-key").value);
    if (!vk) return showToast("Укажите корректную клавишу (A-Z, 0-9, F1-F12, Num0-Num9)", "error");
    const isEditing = (state.ahkEditHkIdx >= 0 && state.ahkEditHkIdx < state.ahk.hotkeys.length);
    const prev = isEditing ? state.ahk.hotkeys[state.ahkEditHkIdx] : {};
    const entry = {
      name: $("ahk-hk-name").value.trim() || $("ahk-hk-cmd").value.trim() || prev.name || "Бинд",
      vk,
      mod_alt: $("ahk-hk-alt").checked,
      mod_ctrl: $("ahk-hk-ctrl").checked,
      mod_shift: $("ahk-hk-shift").checked,
      command: $("ahk-hk-cmd").value,
      press_enter: $("ahk-hk-enter").checked,
      toggle_autospec: Boolean(prev.toggle_autospec),
      unlock_autospec: Boolean(prev.unlock_autospec),
      teleport_az: Boolean(prev.teleport_az),
      enabled: true
    };
    if (isEditing) {
      state.ahk.hotkeys[state.ahkEditHkIdx] = entry;
      showToast("Бинд изменён (нажми «Сохранить AHK в игру»)", "success");
    } else {
      state.ahk.hotkeys.unshift(entry);
    }
    resetAhkHkForm();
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
              unlock_autospec: false,
              teleport_az: false,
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
