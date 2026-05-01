// Allergens, diet tags, micronutrient targets, and aisle metadata.
// Targets follow general adult RDAs and serve as defaults — users can customize.

const ALLERGENS = [
  { id: "gluten",     es: "Gluten",                   en: "Gluten" },
  { id: "dairy",      es: "Lácteos",                  en: "Dairy" },
  { id: "egg",        es: "Huevo",                    en: "Egg" },
  { id: "soy",        es: "Soja",                     en: "Soy" },
  { id: "peanut",     es: "Cacahuete",                en: "Peanut" },
  { id: "tree_nut",   es: "Frutos secos",             en: "Tree nuts" },
  { id: "fish",       es: "Pescado",                  en: "Fish" },
  { id: "shellfish",  es: "Mariscos",                 en: "Shellfish" },
  { id: "sesame",     es: "Sésamo",                   en: "Sesame" },
  { id: "mustard",    es: "Mostaza",                  en: "Mustard" },
  { id: "celery",     es: "Apio",                     en: "Celery" },
  { id: "sulphite",   es: "Sulfitos",                 en: "Sulphites" },
  { id: "lupin",      es: "Altramuces",               en: "Lupin" },
  { id: "mollusc",    es: "Moluscos",                 en: "Molluscs" },
  { id: "corn",       es: "Maíz",                     en: "Corn" },
  { id: "nightshade", es: "Solanáceas (tomate, etc.)", en: "Nightshades" }
];

const DIET_TAGS = [
  { id: "vegetarian",   es: "Vegetariano",        en: "Vegetarian" },
  { id: "vegan",        es: "Vegano",             en: "Vegan" },
  { id: "pescatarian",  es: "Pescetariano",       en: "Pescatarian" },
  { id: "gluten_free",  es: "Sin gluten",         en: "Gluten-free" },
  { id: "dairy_free",   es: "Sin lácteos",        en: "Dairy-free" },
  { id: "low_carb",     es: "Bajo en carbohidratos", en: "Low-carb" },
  { id: "high_protein", es: "Alto en proteína",   en: "High-protein" },
  { id: "mediterranean", es: "Mediterránea",      en: "Mediterranean" }
];

// Default daily targets (per person, adult). Customizable in the UI.
const DEFAULT_TARGETS = {
  kcal: 2000,
  protein_g: 75,
  carbs_g: 250,
  fat_g: 65,
  fiber_g: 30,
  iron_mg: 14,
  b12_mcg: 2.4,
  zinc_mg: 9,
  calcium_mg: 1000,
  vit_d_mcg: 15
};

const AISLES = [
  { id: "produce",  es: "Frutas y verduras",   en: "Produce" },
  { id: "protein",  es: "Carnicería / Pescadería", en: "Meat & Seafood" },
  { id: "dairy",    es: "Lácteos / Bebidas vegetales", en: "Dairy & Plant Milks" },
  { id: "bakery",   es: "Panadería",           en: "Bakery" },
  { id: "pantry",   es: "Despensa",            en: "Pantry" },
  { id: "frozen",   es: "Congelados",          en: "Frozen" },
  { id: "spices",   es: "Especias",            en: "Spices" },
  { id: "beverages", es: "Bebidas",            en: "Beverages" }
];

module.exports = { ALLERGENS, DIET_TAGS, DEFAULT_TARGETS, AISLES };
