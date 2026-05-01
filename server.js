// NutriSafe Planner — Express server
// Free-tier deploy on Render: listens on process.env.PORT, no DB, JSON-only.

const path = require("path");
const express = require("express");
const { RECIPES } = require("./data/recipes");
const { ALLERGENS, DIET_TAGS, DEFAULT_TARGETS, AISLES } = require("./data/meta");

const app = express();
app.use(express.json({ limit: "256kb" }));
app.use(express.static(path.join(__dirname, "public")));

// ────────────────────────────────────────────────────────────
// Helpers
// ────────────────────────────────────────────────────────────

function isSafeForAllergens(recipe, excludeAllergens) {
  if (!excludeAllergens || excludeAllergens.length === 0) return true;
  const set = new Set(excludeAllergens);
  return !recipe.allergens.some(a => set.has(a));
}

function matchesDiet(recipe, requiredDietTags) {
  if (!requiredDietTags || requiredDietTags.length === 0) return true;
  return requiredDietTags.every(tag => recipe.diet_tags.includes(tag));
}

function filterRecipes({ excludeAllergens = [], dietTags = [], category = null } = {}) {
  return RECIPES.filter(r => {
    if (category && r.category !== category) return false;
    if (!isSafeForAllergens(r, excludeAllergens)) return false;
    if (!matchesDiet(r, dietTags)) return false;
    return true;
  });
}

function dayFitScore(recipe, remainingTargets, dailyTargets) {
  const n = recipe.nutrition;
  let score = 0;
  const dims = [
    ["kcal", 1.0],
    ["protein_g", 1.2],
    ["carbs_g", 0.5],
    ["fat_g", 0.6]
  ];
  for (const [k, weight] of dims) {
    const remain = remainingTargets[k];
    const target = dailyTargets[k] || 1;
    const delta = n[k] - remain;
    const norm = Math.abs(delta) / target;
    score += norm * weight * (delta > 0 ? 1.5 : 1.0);
  }
  return score;
}

function shuffle(arr, seed) {
  const a = arr.slice();
  let s = seed || Date.now();
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

function pickBestFit(pool, remaining, targets) {
  if (!pool || pool.length === 0) return null;
  let best = null, bestScore = Infinity;
  for (const r of pool) {
    const s = dayFitScore(r, remaining, targets);
    if (s < bestScore) { bestScore = s; best = r; }
  }
  return best || pool[0];
}

function subtract(target, nutr) {
  const out = {};
  for (const k of Object.keys(target)) {
    const v = nutr[k] !== undefined ? nutr[k] : 0;
    out[k] = target[k] - v;
  }
  return out;
}
function scale(obj, f) {
  const out = {};
  for (const k of Object.keys(obj)) out[k] = obj[k] * f;
  return out;
}
function sumNutrition(recipes) {
  const keys = ["kcal","protein_g","carbs_g","fat_g","fiber_g","iron_mg","b12_mcg","zinc_mg","calcium_mg","vit_d_mcg"];
  const out = Object.fromEntries(keys.map(k => [k, 0]));
  for (const r of recipes) {
    for (const k of keys) out[k] += r.nutrition[k] || 0;
  }
  for (const k of keys) out[k] = Math.round(out[k] * 10) / 10;
  return out;
}

function generateWeeklyPlan({ excludeAllergens, dietTags, targets, includeSnack, days = 7, seed }) {
  const breakfasts = filterRecipes({ excludeAllergens, dietTags, category: "breakfast" });
  const lunches    = filterRecipes({ excludeAllergens, dietTags, category: "lunch" });
  const dinners    = filterRecipes({ excludeAllergens, dietTags, category: "dinner" });
  const snacks     = filterRecipes({ excludeAllergens, dietTags, category: "snack" });

  const insufficient = [];
  if (breakfasts.length === 0) insufficient.push("breakfast");
  if (lunches.length === 0) insufficient.push("lunch");
  if (dinners.length === 0) insufficient.push("dinner");
  if (includeSnack && snacks.length === 0) insufficient.push("snack");

  // Bail if any required main meal has zero matches.
  if (breakfasts.length === 0 || lunches.length === 0 || dinners.length === 0) {
    return { plan: [], insufficient };
  }

  const t = Object.assign({}, DEFAULT_TARGETS, targets || {});
  const baseSeed = seed || Date.now();

  let bPool = shuffle(breakfasts, baseSeed + 1);
  let lPool = shuffle(lunches, baseSeed + 2);
  let dPool = shuffle(dinners, baseSeed + 3);
  let sPool = shuffle(snacks, baseSeed + 4);

  const plan = [];
  for (let i = 0; i < days; i++) {
    if (bPool.length === 0) bPool = shuffle(breakfasts, baseSeed + 100 + i);
    if (lPool.length === 0) lPool = shuffle(lunches, baseSeed + 200 + i);
    if (dPool.length === 0) dPool = shuffle(dinners, baseSeed + 300 + i);
    if (includeSnack && sPool.length === 0 && snacks.length > 0) sPool = shuffle(snacks, baseSeed + 400 + i);

    const breakfast = bPool.shift();
    const remainingAfterB = subtract(t, breakfast.nutrition);

    const lunchTarget = scale(remainingAfterB, 0.5);
    const lunch = pickBestFit(lPool, lunchTarget, t);
    if (lunch) lPool = lPool.filter(r => r.id !== lunch.id);

    const remainingAfterL = lunch ? subtract(remainingAfterB, lunch.nutrition) : remainingAfterB;

    const dinner = pickBestFit(dPool, remainingAfterL, t);
    if (dinner) dPool = dPool.filter(r => r.id !== dinner.id);

    let snack = null;
    if (includeSnack && sPool.length > 0) {
      const remainingAfterD = dinner ? subtract(remainingAfterL, dinner.nutrition) : remainingAfterL;
      snack = pickBestFit(sPool, remainingAfterD, t);
      if (snack) sPool = sPool.filter(r => r.id !== snack.id);
    }

    const meals = {};
    if (breakfast) meals.breakfast = breakfast;
    if (lunch) meals.lunch = lunch;
    if (dinner) meals.dinner = dinner;
    if (snack) meals.snack = snack;
    plan.push({
      day: i + 1,
      meals,
      totals: sumNutrition([breakfast, lunch, dinner, snack].filter(Boolean))
    });
  }

  return { plan, insufficient };
}

function buildShoppingList(plan, lang, pantryItems) {
  lang = lang || "es";
  pantryItems = pantryItems || [];
  const map = new Map();
  const pantrySet = new Set(pantryItems.map(s => s.toLowerCase().trim()));

  for (const day of plan) {
    for (const meal of Object.values(day.meals)) {
      for (const ing of meal.ingredients) {
        const display = ing[lang] || ing.es;
        if (pantrySet.has(display.toLowerCase())) continue;
        const key = display + "__" + ing.unit + "__" + ing.aisle;
        if (!map.has(key)) {
          map.set(key, { name: display, qty: 0, unit: ing.unit, aisle: ing.aisle });
        }
        map.get(key).qty += ing.qty;
      }
    }
  }

  const items = Array.from(map.values()).map(i => ({
    name: i.name,
    qty: Math.round(i.qty * 100) / 100,
    unit: i.unit,
    aisle: i.aisle
  }));

  const aisleOrder = AISLES.map(a => a.id);
  items.sort((a, b) => {
    const ai = aisleOrder.indexOf(a.aisle);
    const bi = aisleOrder.indexOf(b.aisle);
    if (ai !== bi) return ai - bi;
    return a.name.localeCompare(b.name);
  });

  const groups = {};
  for (const it of items) {
    if (!groups[it.aisle]) groups[it.aisle] = [];
    groups[it.aisle].push(it);
  }
  return { groups, total_items: items.length };
}

// ────────────────────────────────────────────────────────────
// API routes
// ────────────────────────────────────────────────────────────

app.get("/api/health", (req, res) => res.json({ ok: true, recipes: RECIPES.length }));

app.get("/api/meta", (req, res) => {
  res.json({ allergens: ALLERGENS, dietTags: DIET_TAGS, defaultTargets: DEFAULT_TARGETS, aisles: AISLES });
});

app.get("/api/recipes", (req, res) => {
  const exclude = (req.query.exclude || "").split(",").filter(Boolean);
  const diet = (req.query.diet || "").split(",").filter(Boolean);
  const category = req.query.category || null;
  const filtered = filterRecipes({ excludeAllergens: exclude, dietTags: diet, category });
  res.json({ count: filtered.length, recipes: filtered });
});

app.post("/api/plan", (req, res) => {
  try {
    const body = req.body || {};
    const result = generateWeeklyPlan({
      excludeAllergens: body.excludeAllergens || [],
      dietTags: body.dietTags || [],
      targets: body.targets || {},
      includeSnack: body.includeSnack !== false,
      days: body.days || 7,
      seed: body.seed
    });
    res.json(result);
  } catch (err) {
    console.error("plan error", err);
    res.status(500).json({ error: "plan_generation_failed", detail: String(err.message) });
  }
});

app.post("/api/shopping-list", (req, res) => {
  try {
    const body = req.body || {};
    const list = buildShoppingList(body.plan || [], body.lang || "es", body.pantryItems || []);
    res.json(list);
  } catch (err) {
    console.error("shopping list error", err);
    res.status(500).json({ error: "shopping_list_failed", detail: String(err.message) });
  }
});

// SPA fallback
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log("NutriSafe Planner listening on :" + PORT);
  });
}

module.exports = { app, generateWeeklyPlan, buildShoppingList, filterRecipes };
