// NutriSafe Planner — frontend logic
// Vanilla JS, no build step. Talks to the Express backend.

(function () {
  const STATE = {
    lang: localStorage.getItem("ns_lang") || "es",
    meta: null,
    profile: loadProfile(),
    plan: null
  };
  window.LANG = STATE.lang;

  const METRIC_KEYS = ["kcal","protein_g","carbs_g","fat_g","fiber_g","iron_mg","b12_mcg","zinc_mg","calcium_mg","vit_d_mcg"];
  const METRIC_UNITS = {
    kcal: "kcal", protein_g: "g", carbs_g: "g", fat_g: "g", fiber_g: "g",
    iron_mg: "mg", b12_mcg: "µg", zinc_mg: "mg", calcium_mg: "mg", vit_d_mcg: "µg"
  };

  // ───────────── Persistence ─────────────
  function loadProfile() {
    try {
      return JSON.parse(localStorage.getItem("ns_profile")) || defaultProfile();
    } catch (e) { return defaultProfile(); }
  }
  function defaultProfile() {
    return {
      excludeAllergens: [],
      dietTags: [],
      targets: null, // null = use server defaults
      includeSnack: true,
      pantryItems: []
    };
  }
  function saveProfile() {
    localStorage.setItem("ns_profile", JSON.stringify(STATE.profile));
  }

  // ───────────── Bootstrap ─────────────
  init();

  async function init() {
    setupTabs();
    setupLangSwitch();
    applyI18n();

    try {
      const res = await fetch("/api/meta");
      STATE.meta = await res.json();
    } catch (e) {
      console.error("Failed to load meta", e);
      STATE.meta = { allergens: [], dietTags: [], defaultTargets: {}, aisles: [] };
    }

    renderProfile();
    setupProfileActions();
    setupPlanActions();
    setupShoppingActions();
    renderEmptyTracker();

    // Try to render previously generated plan if present
    const savedPlan = sessionStorage.getItem("ns_plan");
    if (savedPlan) {
      try { STATE.plan = JSON.parse(savedPlan); renderPlan(); renderTracker(); } catch (e) {}
    }
  }

  // ───────────── Tabs ─────────────
  function setupTabs() {
    document.querySelectorAll(".tab").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
        document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
      });
    });
  }

  // ───────────── i18n ─────────────
  function setupLangSwitch() {
    document.getElementById("lang-es").addEventListener("click", () => setLang("es"));
    document.getElementById("lang-en").addEventListener("click", () => setLang("en"));
  }
  function setLang(lang) {
    STATE.lang = lang;
    window.LANG = lang;
    localStorage.setItem("ns_lang", lang);
    document.documentElement.lang = lang;
    document.getElementById("lang-es").classList.toggle("active", lang === "es");
    document.getElementById("lang-en").classList.toggle("active", lang === "en");
    applyI18n();
    renderProfile();
    if (STATE.plan) { renderPlan(); renderTracker(); }
    document.getElementById("shopping-output").innerHTML = "";
    document.getElementById("shopping-status").textContent = "";
  }
  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = window.t(el.dataset.i18n);
    });
  }

  // ───────────── Profile rendering ─────────────
  function renderProfile() {
    renderChips("allergen-list", STATE.meta.allergens || [], STATE.profile.excludeAllergens, (id, on) => {
      STATE.profile.excludeAllergens = toggleInArray(STATE.profile.excludeAllergens, id, on);
    });
    renderChips("diet-list", STATE.meta.dietTags || [], STATE.profile.dietTags, (id, on) => {
      STATE.profile.dietTags = toggleInArray(STATE.profile.dietTags, id, on);
    });
    renderTargetsForm();
    document.getElementById("pantry-text").value = (STATE.profile.pantryItems || []).join("\n");
    document.getElementById("include-snack").checked = STATE.profile.includeSnack !== false;
  }

  function renderChips(containerId, items, selectedIds, onToggle) {
    const c = document.getElementById(containerId);
    c.innerHTML = "";
    const lang = STATE.lang;
    for (const item of items) {
      const checked = selectedIds.includes(item.id);
      const label = document.createElement("label");
      label.className = "chip" + (checked ? " checked" : "");
      const input = document.createElement("input");
      input.type = "checkbox"; input.checked = checked;
      input.addEventListener("change", () => {
        label.classList.toggle("checked", input.checked);
        onToggle(item.id, input.checked);
      });
      label.appendChild(input);
      label.append(item[lang] || item.en || item.id);
      c.appendChild(label);
    }
  }

  function renderTargetsForm() {
    const c = document.getElementById("targets-form");
    c.innerHTML = "";
    const defaults = STATE.meta.defaultTargets || {};
    const current = STATE.profile.targets || {};
    for (const key of METRIC_KEYS) {
      const row = document.createElement("div"); row.className = "target-row";
      const lbl = document.createElement("label");
      lbl.textContent = `${window.t("metric." + key)} (${METRIC_UNITS[key]})`;
      const input = document.createElement("input");
      input.type = "number"; input.step = "0.1"; input.min = "0";
      input.value = current[key] !== undefined ? current[key] : defaults[key];
      input.dataset.key = key;
      input.addEventListener("change", () => {
        const v = parseFloat(input.value);
        if (!isNaN(v)) {
          STATE.profile.targets = STATE.profile.targets || { ...defaults };
          STATE.profile.targets[key] = v;
        }
      });
      row.appendChild(lbl); row.appendChild(input);
      c.appendChild(row);
    }
  }

  function toggleInArray(arr, id, on) {
    const set = new Set(arr);
    if (on) set.add(id); else set.delete(id);
    return [...set];
  }

  function setupProfileActions() {
    document.getElementById("save-profile").addEventListener("click", () => {
      const text = document.getElementById("pantry-text").value || "";
      STATE.profile.pantryItems = text.split("\n").map(s => s.trim()).filter(Boolean);
      STATE.profile.includeSnack = document.getElementById("include-snack").checked;
      saveProfile();
      const el = document.getElementById("save-status");
      el.textContent = window.t("profile.saved");
      setTimeout(() => { el.textContent = ""; }, 1800);
    });
    document.getElementById("targets-reset").addEventListener("click", () => {
      STATE.profile.targets = null;
      renderTargetsForm();
      saveProfile();
    });
  }

  // ───────────── Plan ─────────────
  function setupPlanActions() {
    document.getElementById("generate-plan").addEventListener("click", generatePlan);
    document.getElementById("include-snack").addEventListener("change", (e) => {
      STATE.profile.includeSnack = e.target.checked;
    });
  }

  async function generatePlan() {
    const status = document.getElementById("plan-status");
    status.textContent = window.t("plan.generating");
    document.getElementById("plan-output").innerHTML = "";

    // Pull pantry from textarea (in case unsaved)
    const pantryText = document.getElementById("pantry-text").value || "";
    STATE.profile.pantryItems = pantryText.split("\n").map(s => s.trim()).filter(Boolean);

    const body = {
      excludeAllergens: STATE.profile.excludeAllergens,
      dietTags: STATE.profile.dietTags,
      targets: STATE.profile.targets || STATE.meta.defaultTargets,
      includeSnack: document.getElementById("include-snack").checked,
      days: 7,
      seed: Date.now()
    };
    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      STATE.plan = data;
      sessionStorage.setItem("ns_plan", JSON.stringify(data));

      if (data.insufficient && data.insufficient.length) {
        status.textContent = window.t("plan.insufficient", { cats: data.insufficient.join(", ") });
      } else {
        status.textContent = "";
      }
      renderPlan();
      renderTracker();
    } catch (err) {
      console.error(err);
      status.textContent = "Error: " + err.message;
    }
  }

  function renderPlan() {
    const c = document.getElementById("plan-output");
    c.innerHTML = "";
    const lang = STATE.lang;
    if (!STATE.plan || !STATE.plan.plan) {
      c.innerHTML = `<p class="muted">${window.t("plan.empty")}</p>`;
      return;
    }
    for (const day of STATE.plan.plan) {
      const card = document.createElement("div"); card.className = "day-card";
      const h = document.createElement("h3"); h.textContent = `${window.t("plan.day")} ${day.day}`;
      card.appendChild(h);
      const order = ["breakfast", "lunch", "dinner", "snack"];
      for (const m of order) {
        const r = day.meals[m];
        if (!r) continue;
        const row = document.createElement("div"); row.className = "meal-row";
        const lab = document.createElement("div"); lab.className = "meal-label";
        lab.textContent = window.t("meal." + m);
        const name = document.createElement("div"); name.className = "meal-name";
        name.textContent = r.name[lang] || r.name.en;
        if (r.allergens.length) {
          const tags = document.createElement("div"); tags.className = "allergen-tags";
          for (const a of r.allergens) {
            const al = (STATE.meta.allergens || []).find(x => x.id === a);
            const t = document.createElement("span"); t.className = "tag";
            t.textContent = al ? (al[lang] || al.en) : a;
            tags.appendChild(t);
          }
          name.appendChild(tags);
        }
        const kcal = document.createElement("div"); kcal.className = "meal-kcal";
        kcal.textContent = `${r.nutrition.kcal} kcal · ${r.nutrition.protein_g}g P`;
        row.appendChild(lab); row.appendChild(name); row.appendChild(kcal);
        card.appendChild(row);
      }
      const totals = document.createElement("div"); totals.className = "day-totals";
      const t = day.totals;
      for (const [k, label] of [["kcal","kcal"],["protein_g","P"],["carbs_g","C"],["fat_g","F"],["fiber_g",window.t("metric.fiber_g")]]) {
        const p = document.createElement("span"); p.className = "totals-pill";
        p.textContent = `${Math.round(t[k])}${k==="kcal"?"":"g"} ${label}`;
        totals.appendChild(p);
      }
      card.appendChild(totals);
      c.appendChild(card);
    }
  }

  // ───────────── Shopping list ─────────────
  function setupShoppingActions() {
    document.getElementById("build-shopping").addEventListener("click", buildShopping);
    document.getElementById("copy-shopping").addEventListener("click", copyShopping);
    document.getElementById("print-shopping").addEventListener("click", () => window.print());
  }

  async function buildShopping() {
    const status = document.getElementById("shopping-status");
    const out = document.getElementById("shopping-output");
    out.innerHTML = "";
    if (!STATE.plan || !STATE.plan.plan) {
      status.textContent = window.t("shopping.empty");
      return;
    }
    status.textContent = "…";

    // Get latest pantry
    const pantryText = document.getElementById("pantry-text").value || "";
    const pantryItems = pantryText.split("\n").map(s => s.trim()).filter(Boolean);

    try {
      const res = await fetch("/api/shopping-list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: STATE.plan.plan, lang: STATE.lang, pantryItems })
      });
      const data = await res.json();
      renderShopping(data);
      status.textContent = window.t("shopping.totalItems", { n: data.total_items });
    } catch (err) {
      status.textContent = "Error: " + err.message;
    }
  }

  function renderShopping(data) {
    const out = document.getElementById("shopping-output");
    out.innerHTML = "";
    const lang = STATE.lang;
    const aisleMeta = STATE.meta.aisles || [];
    for (const aisleId of Object.keys(data.groups)) {
      const meta = aisleMeta.find(a => a.id === aisleId);
      const card = document.createElement("div"); card.className = "aisle-card";
      const h = document.createElement("h4"); h.textContent = meta ? (meta[lang] || meta.en) : aisleId;
      card.appendChild(h);
      for (const it of data.groups[aisleId]) {
        const row = document.createElement("label"); row.className = "shop-item";
        const left = document.createElement("span");
        const cb = document.createElement("input"); cb.type = "checkbox";
        cb.addEventListener("change", () => row.classList.toggle("done", cb.checked));
        const name = document.createElement("span"); name.className = "shop-name";
        name.textContent = it.name;
        left.appendChild(cb); left.appendChild(name);
        const qty = document.createElement("span"); qty.className = "shop-qty";
        qty.textContent = `${formatQty(it.qty)} ${it.unit}`;
        row.appendChild(left); row.appendChild(qty);
        card.appendChild(row);
      }
      out.appendChild(card);
    }
  }
  function formatQty(q) {
    if (q === Math.floor(q)) return String(q);
    return q.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  }

  async function copyShopping() {
    const out = document.getElementById("shopping-output");
    if (!out.children.length) return;
    let text = "";
    for (const card of out.children) {
      const h = card.querySelector("h4");
      text += "\n## " + h.textContent + "\n";
      for (const row of card.querySelectorAll(".shop-item")) {
        const name = row.querySelector(".shop-name").textContent;
        const qty = row.querySelector(".shop-qty").textContent;
        text += `- ${name} — ${qty}\n`;
      }
    }
    try {
      await navigator.clipboard.writeText(text.trim());
      const status = document.getElementById("shopping-status");
      const prev = status.textContent;
      status.textContent = window.t("shopping.copied");
      setTimeout(() => status.textContent = prev, 1800);
    } catch (e) { console.error(e); }
  }

  // ───────────── Tracker ─────────────
  function renderEmptyTracker() {
    document.getElementById("tracker-output").innerHTML = `<p class="muted">${window.t("tracker.empty")}</p>`;
  }
  function renderTracker() {
    if (!STATE.plan || !STATE.plan.plan) { renderEmptyTracker(); return; }
    const targets = STATE.profile.targets || STATE.meta.defaultTargets;
    const days = STATE.plan.plan.length;
    const sum = {}; METRIC_KEYS.forEach(k => sum[k] = 0);
    for (const d of STATE.plan.plan) {
      for (const k of METRIC_KEYS) sum[k] += d.totals[k] || 0;
    }
    const out = document.getElementById("tracker-output");
    out.innerHTML = "";
    for (const k of METRIC_KEYS) {
      const avg = sum[k] / days;
      const tgt = targets[k] || 0;
      const pct = tgt ? Math.min(150, (avg / tgt) * 100) : 0;
      const card = document.createElement("div"); card.className = "metric-card";
      const h = document.createElement("h5"); h.textContent = window.t("metric." + k);
      const v = document.createElement("div"); v.className = "metric-value";
      v.textContent = `${avg.toFixed(k === "kcal" ? 0 : 1)} ${METRIC_UNITS[k]}`;
      const tg = document.createElement("div"); tg.className = "metric-target";
      tg.textContent = `${window.t("tracker.avgDaily")} · obj. ${tgt} ${METRIC_UNITS[k]} · ${Math.round(pct)}%`;
      const bar = document.createElement("div"); bar.className = "metric-bar";
      const fill = document.createElement("div"); fill.className = "metric-fill";
      if (pct < 70) fill.classList.add("low");
      if (pct > 120) fill.classList.add("over");
      fill.style.width = `${Math.min(100, pct)}%`;
      bar.appendChild(fill);
      card.appendChild(h); card.appendChild(v); card.appendChild(tg); card.appendChild(bar);
      out.appendChild(card);
    }
  }
})();
