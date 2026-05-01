// Recipe database for NutriSafe Planner.
// Every recipe declares the allergens it CONTAINS so the safety filter can exclude it.
// Nutrition values are per serving and approximate (USDA-aligned), suitable for planning.
//
// Allergen vocabulary (lowercase, English IDs used internally):
//   gluten, dairy, egg, soy, peanut, tree_nut, fish, shellfish,
//   sesame, mustard, celery, sulphite, lupin, mollusc, corn, nightshade
//
// Diet tags: vegetarian, vegan, pescatarian, gluten_free, dairy_free, low_carb, high_protein, mediterranean
//
// Aisle vocabulary (for shopping list grouping): produce, protein, dairy, bakery, pantry,
//   frozen, spices, beverages.

const RECIPES = [
  // ───────────── BREAKFAST ─────────────
  {
    id: "b01",
    category: "breakfast",
    name: { es: "Avena con frutos rojos y semillas", en: "Berry & seed oatmeal" },
    servings: 1, prep_min: 10,
    ingredients: [
      { es: "Avena en hojuelas (sin gluten)", en: "Gluten-free rolled oats", qty: 50, unit: "g", aisle: "pantry" },
      { es: "Bebida de almendras sin azúcar", en: "Unsweetened almond milk", qty: 240, unit: "ml", aisle: "dairy" },
      { es: "Frutos rojos mixtos", en: "Mixed berries", qty: 80, unit: "g", aisle: "produce" },
      { es: "Semillas de chía", en: "Chia seeds", qty: 10, unit: "g", aisle: "pantry" },
      { es: "Miel", en: "Honey", qty: 5, unit: "g", aisle: "pantry" }
    ],
    allergens: ["tree_nut"],
    diet_tags: ["vegetarian", "dairy_free", "gluten_free", "mediterranean"],
    nutrition: { kcal: 340, protein_g: 9, carbs_g: 56, fat_g: 9, fiber_g: 11, iron_mg: 3.2, b12_mcg: 0, zinc_mg: 2.1, calcium_mg: 380, vit_d_mcg: 1.2 }
  },
  {
    id: "b02",
    category: "breakfast",
    name: { es: "Tostadas de aguacate y huevo pochado", en: "Avocado toast with poached egg" },
    servings: 1, prep_min: 10,
    ingredients: [
      { es: "Pan integral", en: "Whole-wheat bread", qty: 2, unit: "slice", aisle: "bakery" },
      { es: "Aguacate", en: "Avocado", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Huevo", en: "Egg", qty: 1, unit: "unit", aisle: "protein" },
      { es: "Sal", en: "Salt", qty: 1, unit: "g", aisle: "spices" },
      { es: "Pimienta negra", en: "Black pepper", qty: 1, unit: "g", aisle: "spices" }
    ],
    allergens: ["gluten", "egg"],
    diet_tags: ["vegetarian", "high_protein", "mediterranean"],
    nutrition: { kcal: 380, protein_g: 16, carbs_g: 32, fat_g: 22, fiber_g: 9, iron_mg: 3.0, b12_mcg: 0.6, zinc_mg: 2.0, calcium_mg: 90, vit_d_mcg: 1.1 }
  },
  {
    id: "b03",
    category: "breakfast",
    name: { es: "Yogur griego con plátano y nueces", en: "Greek yogurt with banana and walnuts" },
    servings: 1, prep_min: 5,
    ingredients: [
      { es: "Yogur griego natural", en: "Plain Greek yogurt", qty: 200, unit: "g", aisle: "dairy" },
      { es: "Plátano", en: "Banana", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Nueces", en: "Walnuts", qty: 15, unit: "g", aisle: "pantry" },
      { es: "Canela", en: "Cinnamon", qty: 1, unit: "g", aisle: "spices" }
    ],
    allergens: ["dairy", "tree_nut"],
    diet_tags: ["vegetarian", "high_protein", "gluten_free"],
    nutrition: { kcal: 320, protein_g: 21, carbs_g: 32, fat_g: 12, fiber_g: 4, iron_mg: 0.6, b12_mcg: 1.1, zinc_mg: 1.6, calcium_mg: 230, vit_d_mcg: 0.2 }
  },
  {
    id: "b04",
    category: "breakfast",
    name: { es: "Bowl de quinoa con manzana y canela", en: "Quinoa apple-cinnamon bowl" },
    servings: 1, prep_min: 15,
    ingredients: [
      { es: "Quinoa", en: "Quinoa", qty: 60, unit: "g", aisle: "pantry" },
      { es: "Bebida de avena", en: "Oat milk", qty: 200, unit: "ml", aisle: "dairy" },
      { es: "Manzana", en: "Apple", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Canela", en: "Cinnamon", qty: 1, unit: "g", aisle: "spices" }
    ],
    allergens: [],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free"],
    nutrition: { kcal: 360, protein_g: 10, carbs_g: 68, fat_g: 5, fiber_g: 8, iron_mg: 3.4, b12_mcg: 0, zinc_mg: 1.8, calcium_mg: 220, vit_d_mcg: 0.9 }
  },
  {
    id: "b05",
    category: "breakfast",
    name: { es: "Smoothie verde de espinaca y mango", en: "Spinach mango green smoothie" },
    servings: 1, prep_min: 5,
    ingredients: [
      { es: "Espinaca fresca", en: "Fresh spinach", qty: 50, unit: "g", aisle: "produce" },
      { es: "Mango congelado", en: "Frozen mango", qty: 120, unit: "g", aisle: "frozen" },
      { es: "Bebida de coco", en: "Coconut milk drink", qty: 240, unit: "ml", aisle: "dairy" },
      { es: "Semillas de lino", en: "Flaxseed", qty: 10, unit: "g", aisle: "pantry" }
    ],
    allergens: [],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free"],
    nutrition: { kcal: 230, protein_g: 4, carbs_g: 38, fat_g: 8, fiber_g: 7, iron_mg: 2.4, b12_mcg: 0, zinc_mg: 1.0, calcium_mg: 180, vit_d_mcg: 1.0 }
  },
  {
    id: "b06",
    category: "breakfast",
    name: { es: "Tortilla francesa con espinacas", en: "French omelette with spinach" },
    servings: 1, prep_min: 8,
    ingredients: [
      { es: "Huevo", en: "Egg", qty: 3, unit: "unit", aisle: "protein" },
      { es: "Espinaca fresca", en: "Fresh spinach", qty: 60, unit: "g", aisle: "produce" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 5, unit: "ml", aisle: "pantry" },
      { es: "Sal", en: "Salt", qty: 1, unit: "g", aisle: "spices" }
    ],
    allergens: ["egg"],
    diet_tags: ["vegetarian", "gluten_free", "low_carb", "high_protein", "mediterranean"],
    nutrition: { kcal: 290, protein_g: 22, carbs_g: 3, fat_g: 21, fiber_g: 1, iron_mg: 3.6, b12_mcg: 1.8, zinc_mg: 2.4, calcium_mg: 130, vit_d_mcg: 3.0 }
  },
  {
    id: "b07",
    category: "breakfast",
    name: { es: "Pudín de chía con coco", en: "Coconut chia pudding" },
    servings: 1, prep_min: 5,
    ingredients: [
      { es: "Semillas de chía", en: "Chia seeds", qty: 30, unit: "g", aisle: "pantry" },
      { es: "Bebida de coco", en: "Coconut milk drink", qty: 240, unit: "ml", aisle: "dairy" },
      { es: "Sirope de arce", en: "Maple syrup", qty: 10, unit: "g", aisle: "pantry" },
      { es: "Frutos rojos mixtos", en: "Mixed berries", qty: 60, unit: "g", aisle: "produce" }
    ],
    allergens: [],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free"],
    nutrition: { kcal: 320, protein_g: 7, carbs_g: 32, fat_g: 18, fiber_g: 13, iron_mg: 3.2, b12_mcg: 0, zinc_mg: 2.0, calcium_mg: 360, vit_d_mcg: 1.0 }
  },
  {
    id: "b08",
    category: "breakfast",
    name: { es: "Pancakes de plátano sin gluten", en: "Gluten-free banana pancakes" },
    servings: 2, prep_min: 15,
    ingredients: [
      { es: "Harina de avena sin gluten", en: "Gluten-free oat flour", qty: 100, unit: "g", aisle: "pantry" },
      { es: "Plátano", en: "Banana", qty: 2, unit: "unit", aisle: "produce" },
      { es: "Huevo", en: "Egg", qty: 2, unit: "unit", aisle: "protein" },
      { es: "Bebida de almendras sin azúcar", en: "Unsweetened almond milk", qty: 120, unit: "ml", aisle: "dairy" },
      { es: "Polvo de hornear", en: "Baking powder", qty: 5, unit: "g", aisle: "pantry" }
    ],
    allergens: ["egg", "tree_nut"],
    diet_tags: ["vegetarian", "gluten_free"],
    nutrition: { kcal: 320, protein_g: 12, carbs_g: 54, fat_g: 7, fiber_g: 6, iron_mg: 2.6, b12_mcg: 0.4, zinc_mg: 1.8, calcium_mg: 180, vit_d_mcg: 1.0 }
  },
  {
    id: "b09",
    category: "breakfast",
    name: { es: "Tostadas de pan de centeno con salmón ahumado", en: "Rye toast with smoked salmon" },
    servings: 1, prep_min: 6,
    ingredients: [
      { es: "Pan de centeno", en: "Rye bread", qty: 2, unit: "slice", aisle: "bakery" },
      { es: "Salmón ahumado", en: "Smoked salmon", qty: 60, unit: "g", aisle: "protein" },
      { es: "Queso crema", en: "Cream cheese", qty: 20, unit: "g", aisle: "dairy" },
      { es: "Eneldo", en: "Dill", qty: 2, unit: "g", aisle: "produce" }
    ],
    allergens: ["gluten", "fish", "dairy"],
    diet_tags: ["pescatarian", "high_protein"],
    nutrition: { kcal: 360, protein_g: 22, carbs_g: 30, fat_g: 16, fiber_g: 4, iron_mg: 2.0, b12_mcg: 3.0, zinc_mg: 1.4, calcium_mg: 90, vit_d_mcg: 12.0 }
  },
  {
    id: "b10",
    category: "breakfast",
    name: { es: "Granola casera con yogur de coco", en: "Homemade granola with coconut yogurt" },
    servings: 1, prep_min: 5,
    ingredients: [
      { es: "Granola sin gluten", en: "Gluten-free granola", qty: 50, unit: "g", aisle: "pantry" },
      { es: "Yogur de coco", en: "Coconut yogurt", qty: 150, unit: "g", aisle: "dairy" },
      { es: "Frutos rojos mixtos", en: "Mixed berries", qty: 80, unit: "g", aisle: "produce" }
    ],
    allergens: [],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free"],
    nutrition: { kcal: 380, protein_g: 6, carbs_g: 52, fat_g: 16, fiber_g: 7, iron_mg: 2.0, b12_mcg: 0, zinc_mg: 1.6, calcium_mg: 120, vit_d_mcg: 0.8 }
  },
  {
    id: "b11",
    category: "breakfast",
    name: { es: "Burrito de huevo y frijoles negros", en: "Egg & black bean breakfast burrito" },
    servings: 1, prep_min: 12,
    ingredients: [
      { es: "Tortilla de maíz", en: "Corn tortilla", qty: 2, unit: "unit", aisle: "bakery" },
      { es: "Huevo", en: "Egg", qty: 2, unit: "unit", aisle: "protein" },
      { es: "Frijoles negros cocidos", en: "Cooked black beans", qty: 80, unit: "g", aisle: "pantry" },
      { es: "Salsa de tomate", en: "Tomato salsa", qty: 30, unit: "g", aisle: "pantry" },
      { es: "Aguacate", en: "Avocado", qty: 0.5, unit: "unit", aisle: "produce" }
    ],
    allergens: ["egg", "corn", "nightshade"],
    diet_tags: ["vegetarian", "gluten_free", "high_protein"],
    nutrition: { kcal: 460, protein_g: 22, carbs_g: 48, fat_g: 20, fiber_g: 13, iron_mg: 4.4, b12_mcg: 1.0, zinc_mg: 2.6, calcium_mg: 140, vit_d_mcg: 2.0 }
  },
  {
    id: "b12",
    category: "breakfast",
    name: { es: "Bowl de açaí", en: "Açaí bowl" },
    servings: 1, prep_min: 7,
    ingredients: [
      { es: "Pulpa de açaí congelada", en: "Frozen açaí pulp", qty: 100, unit: "g", aisle: "frozen" },
      { es: "Plátano", en: "Banana", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Bebida de almendras sin azúcar", en: "Unsweetened almond milk", qty: 100, unit: "ml", aisle: "dairy" },
      { es: "Granola sin gluten", en: "Gluten-free granola", qty: 30, unit: "g", aisle: "pantry" },
      { es: "Frutos rojos mixtos", en: "Mixed berries", qty: 60, unit: "g", aisle: "produce" }
    ],
    allergens: ["tree_nut"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free"],
    nutrition: { kcal: 380, protein_g: 6, carbs_g: 64, fat_g: 12, fiber_g: 9, iron_mg: 2.4, b12_mcg: 0, zinc_mg: 1.6, calcium_mg: 250, vit_d_mcg: 1.0 }
  },
  {
    id: "b13",
    category: "breakfast",
    name: { es: "Huevos rancheros simples", en: "Simple huevos rancheros" },
    servings: 1, prep_min: 12,
    ingredients: [
      { es: "Tortilla de maíz", en: "Corn tortilla", qty: 2, unit: "unit", aisle: "bakery" },
      { es: "Huevo", en: "Egg", qty: 2, unit: "unit", aisle: "protein" },
      { es: "Salsa ranchera", en: "Ranchera sauce", qty: 60, unit: "g", aisle: "pantry" },
      { es: "Frijoles negros cocidos", en: "Cooked black beans", qty: 60, unit: "g", aisle: "pantry" }
    ],
    allergens: ["egg", "corn", "nightshade"],
    diet_tags: ["vegetarian", "gluten_free", "high_protein"],
    nutrition: { kcal: 410, protein_g: 22, carbs_g: 42, fat_g: 16, fiber_g: 9, iron_mg: 4.0, b12_mcg: 1.0, zinc_mg: 2.4, calcium_mg: 130, vit_d_mcg: 2.2 }
  },
  {
    id: "b14",
    category: "breakfast",
    name: { es: "Avena sabor manzana al horno", en: "Baked apple oatmeal" },
    servings: 1, prep_min: 25,
    ingredients: [
      { es: "Avena en hojuelas (sin gluten)", en: "Gluten-free rolled oats", qty: 60, unit: "g", aisle: "pantry" },
      { es: "Manzana", en: "Apple", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Bebida de avena", en: "Oat milk", qty: 240, unit: "ml", aisle: "dairy" },
      { es: "Canela", en: "Cinnamon", qty: 1, unit: "g", aisle: "spices" },
      { es: "Pasas", en: "Raisins", qty: 15, unit: "g", aisle: "produce" }
    ],
    allergens: ["sulphite"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free"],
    nutrition: { kcal: 360, protein_g: 9, carbs_g: 70, fat_g: 5, fiber_g: 9, iron_mg: 3.0, b12_mcg: 0, zinc_mg: 2.0, calcium_mg: 240, vit_d_mcg: 0.8 }
  },
  {
    id: "b15",
    category: "breakfast",
    name: { es: "Tofu revuelto con vegetales", en: "Veggie tofu scramble" },
    servings: 1, prep_min: 12,
    ingredients: [
      { es: "Tofu firme", en: "Firm tofu", qty: 150, unit: "g", aisle: "protein" },
      { es: "Pimiento rojo", en: "Red bell pepper", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Espinaca fresca", en: "Fresh spinach", qty: 50, unit: "g", aisle: "produce" },
      { es: "Cúrcuma", en: "Turmeric", qty: 1, unit: "g", aisle: "spices" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 8, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["soy", "nightshade"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free", "high_protein", "low_carb"],
    nutrition: { kcal: 290, protein_g: 22, carbs_g: 8, fat_g: 19, fiber_g: 4, iron_mg: 4.6, b12_mcg: 0, zinc_mg: 2.1, calcium_mg: 380, vit_d_mcg: 0 }
  },

  // ───────────── LUNCH ─────────────
  {
    id: "l01",
    category: "lunch",
    name: { es: "Ensalada mediterránea con quinoa", en: "Mediterranean quinoa salad" },
    servings: 1, prep_min: 15,
    ingredients: [
      { es: "Quinoa", en: "Quinoa", qty: 70, unit: "g", aisle: "pantry" },
      { es: "Pepino", en: "Cucumber", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Tomate cherry", en: "Cherry tomato", qty: 100, unit: "g", aisle: "produce" },
      { es: "Aceitunas kalamata", en: "Kalamata olives", qty: 30, unit: "g", aisle: "pantry" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" },
      { es: "Limón", en: "Lemon", qty: 0.5, unit: "unit", aisle: "produce" }
    ],
    allergens: ["nightshade"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free", "mediterranean"],
    nutrition: { kcal: 430, protein_g: 11, carbs_g: 58, fat_g: 18, fiber_g: 8, iron_mg: 4.0, b12_mcg: 0, zinc_mg: 2.4, calcium_mg: 80, vit_d_mcg: 0 }
  },
  {
    id: "l02",
    category: "lunch",
    name: { es: "Pollo a la plancha con arroz integral y brócoli", en: "Grilled chicken with brown rice and broccoli" },
    servings: 1, prep_min: 25,
    ingredients: [
      { es: "Pechuga de pollo", en: "Chicken breast", qty: 150, unit: "g", aisle: "protein" },
      { es: "Arroz integral cocido", en: "Cooked brown rice", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Brócoli", en: "Broccoli", qty: 150, unit: "g", aisle: "produce" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" },
      { es: "Ajo", en: "Garlic", qty: 1, unit: "clove", aisle: "produce" }
    ],
    allergens: [],
    diet_tags: ["gluten_free", "dairy_free", "high_protein"],
    nutrition: { kcal: 520, protein_g: 45, carbs_g: 50, fat_g: 14, fiber_g: 7, iron_mg: 3.0, b12_mcg: 0.8, zinc_mg: 2.6, calcium_mg: 80, vit_d_mcg: 0.4 }
  },
  {
    id: "l03",
    category: "lunch",
    name: { es: "Buddha bowl con garbanzos", en: "Chickpea Buddha bowl" },
    servings: 1, prep_min: 20,
    ingredients: [
      { es: "Garbanzos cocidos", en: "Cooked chickpeas", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Quinoa", en: "Quinoa", qty: 60, unit: "g", aisle: "pantry" },
      { es: "Espinaca fresca", en: "Fresh spinach", qty: 60, unit: "g", aisle: "produce" },
      { es: "Zanahoria rallada", en: "Grated carrot", qty: 80, unit: "g", aisle: "produce" },
      { es: "Tahini", en: "Tahini", qty: 15, unit: "g", aisle: "pantry" },
      { es: "Limón", en: "Lemon", qty: 0.5, unit: "unit", aisle: "produce" }
    ],
    allergens: ["sesame"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free", "high_protein"],
    nutrition: { kcal: 540, protein_g: 20, carbs_g: 78, fat_g: 16, fiber_g: 14, iron_mg: 6.4, b12_mcg: 0, zinc_mg: 3.4, calcium_mg: 200, vit_d_mcg: 0 }
  },
  {
    id: "l04",
    category: "lunch",
    name: { es: "Salmón al horno con espárragos", en: "Baked salmon with asparagus" },
    servings: 1, prep_min: 20,
    ingredients: [
      { es: "Filete de salmón", en: "Salmon fillet", qty: 150, unit: "g", aisle: "protein" },
      { es: "Espárragos", en: "Asparagus", qty: 150, unit: "g", aisle: "produce" },
      { es: "Limón", en: "Lemon", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["fish"],
    diet_tags: ["pescatarian", "gluten_free", "dairy_free", "low_carb", "high_protein", "mediterranean"],
    nutrition: { kcal: 420, protein_g: 36, carbs_g: 8, fat_g: 26, fiber_g: 4, iron_mg: 2.4, b12_mcg: 4.6, zinc_mg: 1.8, calcium_mg: 60, vit_d_mcg: 14.0 }
  },
  {
    id: "l05",
    category: "lunch",
    name: { es: "Wrap de pavo y verduras", en: "Turkey & veggie wrap" },
    servings: 1, prep_min: 8,
    ingredients: [
      { es: "Tortilla integral", en: "Whole-wheat tortilla", qty: 1, unit: "unit", aisle: "bakery" },
      { es: "Pavo en lonchas", en: "Sliced turkey", qty: 80, unit: "g", aisle: "protein" },
      { es: "Lechuga", en: "Lettuce", qty: 40, unit: "g", aisle: "produce" },
      { es: "Tomate", en: "Tomato", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Mostaza", en: "Mustard", qty: 5, unit: "g", aisle: "pantry" }
    ],
    allergens: ["gluten", "mustard", "nightshade"],
    diet_tags: ["high_protein"],
    nutrition: { kcal: 320, protein_g: 24, carbs_g: 32, fat_g: 8, fiber_g: 4, iron_mg: 2.4, b12_mcg: 1.4, zinc_mg: 2.0, calcium_mg: 80, vit_d_mcg: 0.4 }
  },
  {
    id: "l06",
    category: "lunch",
    name: { es: "Crema de calabaza y jengibre", en: "Pumpkin ginger soup" },
    servings: 1, prep_min: 25,
    ingredients: [
      { es: "Calabaza", en: "Pumpkin", qty: 300, unit: "g", aisle: "produce" },
      { es: "Cebolla", en: "Onion", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Jengibre fresco", en: "Fresh ginger", qty: 10, unit: "g", aisle: "produce" },
      { es: "Caldo de verduras", en: "Vegetable broth", qty: 300, unit: "ml", aisle: "pantry" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["celery"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free"],
    nutrition: { kcal: 250, protein_g: 4, carbs_g: 32, fat_g: 12, fiber_g: 7, iron_mg: 2.6, b12_mcg: 0, zinc_mg: 1.0, calcium_mg: 80, vit_d_mcg: 0 }
  },
  {
    id: "l07",
    category: "lunch",
    name: { es: "Lentejas guisadas con verduras", en: "Stewed lentils with vegetables" },
    servings: 2, prep_min: 35,
    ingredients: [
      { es: "Lentejas pardinas", en: "Brown lentils", qty: 200, unit: "g", aisle: "pantry" },
      { es: "Zanahoria", en: "Carrot", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Cebolla", en: "Onion", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Apio", en: "Celery", qty: 1, unit: "stalk", aisle: "produce" },
      { es: "Pimentón", en: "Paprika", qty: 2, unit: "g", aisle: "spices" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 15, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["celery", "nightshade"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free", "high_protein"],
    nutrition: { kcal: 460, protein_g: 24, carbs_g: 64, fat_g: 12, fiber_g: 16, iron_mg: 7.2, b12_mcg: 0, zinc_mg: 3.6, calcium_mg: 80, vit_d_mcg: 0 }
  },
  {
    id: "l08",
    category: "lunch",
    name: { es: "Sushi bowl deconstruido (sin pescado crudo)", en: "Deconstructed sushi bowl (cooked)" },
    servings: 1, prep_min: 20,
    ingredients: [
      { es: "Arroz para sushi", en: "Sushi rice", qty: 120, unit: "g", aisle: "pantry" },
      { es: "Atún cocido", en: "Cooked tuna", qty: 100, unit: "g", aisle: "protein" },
      { es: "Pepino", en: "Cucumber", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Aguacate", en: "Avocado", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Salsa de soja", en: "Soy sauce", qty: 10, unit: "ml", aisle: "pantry" },
      { es: "Alga nori", en: "Nori seaweed", qty: 2, unit: "g", aisle: "pantry" }
    ],
    allergens: ["fish", "soy"],
    diet_tags: ["pescatarian", "high_protein"],
    nutrition: { kcal: 540, protein_g: 30, carbs_g: 70, fat_g: 14, fiber_g: 6, iron_mg: 2.4, b12_mcg: 2.8, zinc_mg: 1.8, calcium_mg: 60, vit_d_mcg: 4.0 }
  },
  {
    id: "l09",
    category: "lunch",
    name: { es: "Arroz frito con pollo y verduras", en: "Chicken veggie fried rice" },
    servings: 1, prep_min: 18,
    ingredients: [
      { es: "Arroz integral cocido", en: "Cooked brown rice", qty: 180, unit: "g", aisle: "pantry" },
      { es: "Pollo en cubos", en: "Diced chicken", qty: 120, unit: "g", aisle: "protein" },
      { es: "Mezcla de vegetales congelados", en: "Mixed frozen vegetables", qty: 150, unit: "g", aisle: "frozen" },
      { es: "Salsa de soja", en: "Soy sauce", qty: 10, unit: "ml", aisle: "pantry" },
      { es: "Huevo", en: "Egg", qty: 1, unit: "unit", aisle: "protein" },
      { es: "Aceite de sésamo", en: "Sesame oil", qty: 5, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["soy", "egg", "sesame"],
    diet_tags: ["high_protein"],
    nutrition: { kcal: 560, protein_g: 38, carbs_g: 64, fat_g: 16, fiber_g: 7, iron_mg: 3.4, b12_mcg: 0.8, zinc_mg: 3.0, calcium_mg: 90, vit_d_mcg: 1.0 }
  },
  {
    id: "l10",
    category: "lunch",
    name: { es: "Ensalada de atún y judías blancas", en: "Tuna and white bean salad" },
    servings: 1, prep_min: 8,
    ingredients: [
      { es: "Atún en lata", en: "Canned tuna", qty: 100, unit: "g", aisle: "pantry" },
      { es: "Judías blancas cocidas", en: "Cooked white beans", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Cebolla roja", en: "Red onion", qty: 0.25, unit: "unit", aisle: "produce" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" },
      { es: "Vinagre de vino", en: "Wine vinegar", qty: 5, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["fish", "sulphite"],
    diet_tags: ["pescatarian", "gluten_free", "dairy_free", "high_protein", "mediterranean"],
    nutrition: { kcal: 410, protein_g: 32, carbs_g: 36, fat_g: 14, fiber_g: 11, iron_mg: 5.2, b12_mcg: 2.6, zinc_mg: 2.2, calcium_mg: 90, vit_d_mcg: 2.4 }
  },
  {
    id: "l11",
    category: "lunch",
    name: { es: "Pasta de lentejas con marinara", en: "Lentil pasta with marinara" },
    servings: 1, prep_min: 18,
    ingredients: [
      { es: "Pasta de lentejas", en: "Lentil pasta", qty: 80, unit: "g", aisle: "pantry" },
      { es: "Salsa marinara", en: "Marinara sauce", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Espinaca fresca", en: "Fresh spinach", qty: 60, unit: "g", aisle: "produce" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 8, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["nightshade"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free", "high_protein"],
    nutrition: { kcal: 420, protein_g: 21, carbs_g: 56, fat_g: 11, fiber_g: 12, iron_mg: 6.0, b12_mcg: 0, zinc_mg: 2.8, calcium_mg: 100, vit_d_mcg: 0 }
  },
  {
    id: "l12",
    category: "lunch",
    name: { es: "Tabbouleh con garbanzos", en: "Chickpea tabbouleh" },
    servings: 1, prep_min: 15,
    ingredients: [
      { es: "Bulgur cocido", en: "Cooked bulgur", qty: 100, unit: "g", aisle: "pantry" },
      { es: "Garbanzos cocidos", en: "Cooked chickpeas", qty: 100, unit: "g", aisle: "pantry" },
      { es: "Perejil", en: "Parsley", qty: 30, unit: "g", aisle: "produce" },
      { es: "Tomate", en: "Tomato", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Limón", en: "Lemon", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["gluten", "nightshade"],
    diet_tags: ["vegan", "vegetarian", "dairy_free", "mediterranean"],
    nutrition: { kcal: 420, protein_g: 14, carbs_g: 60, fat_g: 14, fiber_g: 11, iron_mg: 4.4, b12_mcg: 0, zinc_mg: 2.4, calcium_mg: 110, vit_d_mcg: 0 }
  },
  {
    id: "l13",
    category: "lunch",
    name: { es: "Curry de garbanzos y espinacas", en: "Chickpea spinach curry" },
    servings: 1, prep_min: 25,
    ingredients: [
      { es: "Garbanzos cocidos", en: "Cooked chickpeas", qty: 180, unit: "g", aisle: "pantry" },
      { es: "Espinaca fresca", en: "Fresh spinach", qty: 100, unit: "g", aisle: "produce" },
      { es: "Leche de coco en lata", en: "Canned coconut milk", qty: 100, unit: "ml", aisle: "pantry" },
      { es: "Cebolla", en: "Onion", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Curry en polvo", en: "Curry powder", qty: 5, unit: "g", aisle: "spices" },
      { es: "Arroz basmati cocido", en: "Cooked basmati rice", qty: 120, unit: "g", aisle: "pantry" }
    ],
    allergens: [],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free", "high_protein"],
    nutrition: { kcal: 580, protein_g: 18, carbs_g: 80, fat_g: 18, fiber_g: 12, iron_mg: 5.6, b12_mcg: 0, zinc_mg: 3.0, calcium_mg: 160, vit_d_mcg: 0 }
  },
  {
    id: "l14",
    category: "lunch",
    name: { es: "Bowl de poke (cocido)", en: "Cooked poke bowl" },
    servings: 1, prep_min: 18,
    ingredients: [
      { es: "Arroz integral cocido", en: "Cooked brown rice", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Salmón cocido", en: "Cooked salmon", qty: 120, unit: "g", aisle: "protein" },
      { es: "Edamame", en: "Edamame", qty: 60, unit: "g", aisle: "frozen" },
      { es: "Pepino", en: "Cucumber", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Aguacate", en: "Avocado", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Salsa de soja", en: "Soy sauce", qty: 10, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["fish", "soy"],
    diet_tags: ["pescatarian", "high_protein"],
    nutrition: { kcal: 580, protein_g: 36, carbs_g: 60, fat_g: 22, fiber_g: 9, iron_mg: 3.4, b12_mcg: 4.0, zinc_mg: 2.8, calcium_mg: 100, vit_d_mcg: 12.0 }
  },
  {
    id: "l15",
    category: "lunch",
    name: { es: "Hamburguesa de garbanzos en pan integral", en: "Chickpea burger on whole-wheat bun" },
    servings: 1, prep_min: 20,
    ingredients: [
      { es: "Garbanzos cocidos", en: "Cooked chickpeas", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Avena en hojuelas (sin gluten)", en: "Gluten-free rolled oats", qty: 20, unit: "g", aisle: "pantry" },
      { es: "Pan de hamburguesa integral", en: "Whole-wheat bun", qty: 1, unit: "unit", aisle: "bakery" },
      { es: "Lechuga", en: "Lettuce", qty: 30, unit: "g", aisle: "produce" },
      { es: "Tomate", en: "Tomato", qty: 1, unit: "slice", aisle: "produce" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["gluten", "nightshade"],
    diet_tags: ["vegan", "vegetarian", "high_protein"],
    nutrition: { kcal: 510, protein_g: 19, carbs_g: 76, fat_g: 14, fiber_g: 12, iron_mg: 5.0, b12_mcg: 0, zinc_mg: 3.0, calcium_mg: 120, vit_d_mcg: 0 }
  },
  {
    id: "l16",
    category: "lunch",
    name: { es: "Ensalada de pollo y manzana", en: "Chicken apple salad" },
    servings: 1, prep_min: 12,
    ingredients: [
      { es: "Pechuga de pollo", en: "Chicken breast", qty: 120, unit: "g", aisle: "protein" },
      { es: "Manzana", en: "Apple", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Espinaca fresca", en: "Fresh spinach", qty: 60, unit: "g", aisle: "produce" },
      { es: "Vinagreta de mostaza", en: "Mustard vinaigrette", qty: 20, unit: "ml", aisle: "pantry" },
      { es: "Pasas", en: "Raisins", qty: 15, unit: "g", aisle: "produce" }
    ],
    allergens: ["mustard", "sulphite"],
    diet_tags: ["gluten_free", "dairy_free", "high_protein"],
    nutrition: { kcal: 380, protein_g: 30, carbs_g: 32, fat_g: 12, fiber_g: 6, iron_mg: 2.6, b12_mcg: 0.6, zinc_mg: 2.0, calcium_mg: 80, vit_d_mcg: 0.2 }
  },
  {
    id: "l17",
    category: "lunch",
    name: { es: "Arroz con frijoles negros estilo caribeño", en: "Caribbean rice and black beans" },
    servings: 1, prep_min: 25,
    ingredients: [
      { es: "Arroz blanco cocido", en: "Cooked white rice", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Frijoles negros cocidos", en: "Cooked black beans", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Pimiento verde", en: "Green bell pepper", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Cebolla", en: "Onion", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Comino", en: "Cumin", qty: 2, unit: "g", aisle: "spices" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["nightshade"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free", "high_protein"],
    nutrition: { kcal: 510, protein_g: 18, carbs_g: 86, fat_g: 11, fiber_g: 14, iron_mg: 4.6, b12_mcg: 0, zinc_mg: 2.6, calcium_mg: 70, vit_d_mcg: 0 }
  },
  {
    id: "l18",
    category: "lunch",
    name: { es: "Sopa minestrone", en: "Minestrone soup" },
    servings: 2, prep_min: 35,
    ingredients: [
      { es: "Pasta corta", en: "Short pasta", qty: 80, unit: "g", aisle: "pantry" },
      { es: "Judías rojas cocidas", en: "Cooked kidney beans", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Tomate triturado", en: "Crushed tomato", qty: 200, unit: "g", aisle: "pantry" },
      { es: "Zanahoria", en: "Carrot", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Apio", en: "Celery", qty: 1, unit: "stalk", aisle: "produce" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["gluten", "celery", "nightshade"],
    diet_tags: ["vegan", "vegetarian", "dairy_free", "mediterranean"],
    nutrition: { kcal: 380, protein_g: 14, carbs_g: 64, fat_g: 8, fiber_g: 10, iron_mg: 4.0, b12_mcg: 0, zinc_mg: 2.0, calcium_mg: 100, vit_d_mcg: 0 }
  },

  // ───────────── DINNER ─────────────
  {
    id: "d01",
    category: "dinner",
    name: { es: "Salmón al horno con batata", en: "Baked salmon with sweet potato" },
    servings: 1, prep_min: 30,
    ingredients: [
      { es: "Filete de salmón", en: "Salmon fillet", qty: 150, unit: "g", aisle: "protein" },
      { es: "Batata", en: "Sweet potato", qty: 200, unit: "g", aisle: "produce" },
      { es: "Brócoli", en: "Broccoli", qty: 150, unit: "g", aisle: "produce" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["fish"],
    diet_tags: ["pescatarian", "gluten_free", "dairy_free", "high_protein", "mediterranean"],
    nutrition: { kcal: 540, protein_g: 36, carbs_g: 48, fat_g: 22, fiber_g: 8, iron_mg: 3.0, b12_mcg: 4.6, zinc_mg: 2.2, calcium_mg: 100, vit_d_mcg: 14.0 }
  },
  {
    id: "d02",
    category: "dinner",
    name: { es: "Pollo asado con verduras de raíz", en: "Roast chicken with root vegetables" },
    servings: 2, prep_min: 45,
    ingredients: [
      { es: "Muslos de pollo", en: "Chicken thighs", qty: 350, unit: "g", aisle: "protein" },
      { es: "Zanahoria", en: "Carrot", qty: 2, unit: "unit", aisle: "produce" },
      { es: "Patata", en: "Potato", qty: 2, unit: "unit", aisle: "produce" },
      { es: "Cebolla", en: "Onion", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Romero", en: "Rosemary", qty: 2, unit: "g", aisle: "spices" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 15, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["nightshade"],
    diet_tags: ["gluten_free", "dairy_free", "high_protein"],
    nutrition: { kcal: 520, protein_g: 36, carbs_g: 44, fat_g: 22, fiber_g: 7, iron_mg: 3.0, b12_mcg: 0.8, zinc_mg: 3.4, calcium_mg: 80, vit_d_mcg: 0.4 }
  },
  {
    id: "d03",
    category: "dinner",
    name: { es: "Stir-fry de tofu con vegetales", en: "Tofu vegetable stir-fry" },
    servings: 1, prep_min: 18,
    ingredients: [
      { es: "Tofu firme", en: "Firm tofu", qty: 180, unit: "g", aisle: "protein" },
      { es: "Pimiento rojo", en: "Red bell pepper", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Brócoli", en: "Broccoli", qty: 150, unit: "g", aisle: "produce" },
      { es: "Salsa de soja", en: "Soy sauce", qty: 15, unit: "ml", aisle: "pantry" },
      { es: "Jengibre fresco", en: "Fresh ginger", qty: 5, unit: "g", aisle: "produce" },
      { es: "Aceite de sésamo", en: "Sesame oil", qty: 5, unit: "ml", aisle: "pantry" },
      { es: "Arroz integral cocido", en: "Cooked brown rice", qty: 150, unit: "g", aisle: "pantry" }
    ],
    allergens: ["soy", "sesame", "nightshade"],
    diet_tags: ["vegan", "vegetarian", "dairy_free", "high_protein"],
    nutrition: { kcal: 540, protein_g: 26, carbs_g: 64, fat_g: 18, fiber_g: 9, iron_mg: 5.0, b12_mcg: 0, zinc_mg: 3.4, calcium_mg: 380, vit_d_mcg: 0 }
  },
  {
    id: "d04",
    category: "dinner",
    name: { es: "Tacos de pescado blanco", en: "White fish tacos" },
    servings: 1, prep_min: 20,
    ingredients: [
      { es: "Filete de bacalao", en: "Cod fillet", qty: 150, unit: "g", aisle: "protein" },
      { es: "Tortilla de maíz", en: "Corn tortilla", qty: 3, unit: "unit", aisle: "bakery" },
      { es: "Repollo morado rallado", en: "Shredded purple cabbage", qty: 80, unit: "g", aisle: "produce" },
      { es: "Lima", en: "Lime", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Aguacate", en: "Avocado", qty: 0.5, unit: "unit", aisle: "produce" }
    ],
    allergens: ["fish", "corn"],
    diet_tags: ["pescatarian", "gluten_free", "dairy_free", "high_protein"],
    nutrition: { kcal: 480, protein_g: 32, carbs_g: 50, fat_g: 16, fiber_g: 10, iron_mg: 2.6, b12_mcg: 1.6, zinc_mg: 1.8, calcium_mg: 120, vit_d_mcg: 1.5 }
  },
  {
    id: "d05",
    category: "dinner",
    name: { es: "Pasta integral con pesto", en: "Whole-wheat pasta with pesto" },
    servings: 1, prep_min: 15,
    ingredients: [
      { es: "Pasta integral", en: "Whole-wheat pasta", qty: 90, unit: "g", aisle: "pantry" },
      { es: "Pesto de albahaca", en: "Basil pesto", qty: 30, unit: "g", aisle: "pantry" },
      { es: "Tomate cherry", en: "Cherry tomato", qty: 100, unit: "g", aisle: "produce" },
      { es: "Queso parmesano", en: "Parmesan cheese", qty: 15, unit: "g", aisle: "dairy" }
    ],
    allergens: ["gluten", "dairy", "tree_nut", "nightshade"],
    diet_tags: ["vegetarian", "mediterranean"],
    nutrition: { kcal: 520, protein_g: 18, carbs_g: 70, fat_g: 18, fiber_g: 9, iron_mg: 3.4, b12_mcg: 0.4, zinc_mg: 2.4, calcium_mg: 220, vit_d_mcg: 0.3 }
  },
  {
    id: "d06",
    category: "dinner",
    name: { es: "Chili vegetariano de tres frijoles", en: "Three-bean veggie chili" },
    servings: 2, prep_min: 35,
    ingredients: [
      { es: "Frijoles negros cocidos", en: "Cooked black beans", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Frijoles rojos cocidos", en: "Cooked kidney beans", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Frijoles pintos cocidos", en: "Cooked pinto beans", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Tomate triturado", en: "Crushed tomato", qty: 250, unit: "g", aisle: "pantry" },
      { es: "Cebolla", en: "Onion", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Comino", en: "Cumin", qty: 3, unit: "g", aisle: "spices" },
      { es: "Chile en polvo", en: "Chili powder", qty: 5, unit: "g", aisle: "spices" }
    ],
    allergens: ["nightshade"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free", "high_protein"],
    nutrition: { kcal: 460, protein_g: 24, carbs_g: 76, fat_g: 4, fiber_g: 22, iron_mg: 7.0, b12_mcg: 0, zinc_mg: 3.6, calcium_mg: 130, vit_d_mcg: 0 }
  },
  {
    id: "d07",
    category: "dinner",
    name: { es: "Pavo molido con calabacín", en: "Ground turkey & zucchini" },
    servings: 1, prep_min: 20,
    ingredients: [
      { es: "Pavo molido", en: "Ground turkey", qty: 150, unit: "g", aisle: "protein" },
      { es: "Calabacín", en: "Zucchini", qty: 200, unit: "g", aisle: "produce" },
      { es: "Tomate triturado", en: "Crushed tomato", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Ajo", en: "Garlic", qty: 2, unit: "clove", aisle: "produce" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["nightshade"],
    diet_tags: ["gluten_free", "dairy_free", "low_carb", "high_protein"],
    nutrition: { kcal: 380, protein_g: 36, carbs_g: 16, fat_g: 18, fiber_g: 5, iron_mg: 3.0, b12_mcg: 1.6, zinc_mg: 3.6, calcium_mg: 70, vit_d_mcg: 0.4 }
  },
  {
    id: "d08",
    category: "dinner",
    name: { es: "Pizza de coliflor casera", en: "Homemade cauliflower pizza" },
    servings: 1, prep_min: 35,
    ingredients: [
      { es: "Base de pizza de coliflor", en: "Cauliflower pizza crust", qty: 1, unit: "unit", aisle: "frozen" },
      { es: "Salsa de tomate", en: "Tomato sauce", qty: 80, unit: "g", aisle: "pantry" },
      { es: "Mozzarella", en: "Mozzarella", qty: 60, unit: "g", aisle: "dairy" },
      { es: "Champiñones", en: "Mushrooms", qty: 60, unit: "g", aisle: "produce" },
      { es: "Albahaca", en: "Basil", qty: 5, unit: "g", aisle: "produce" }
    ],
    allergens: ["dairy", "nightshade"],
    diet_tags: ["vegetarian", "gluten_free"],
    nutrition: { kcal: 460, protein_g: 22, carbs_g: 38, fat_g: 22, fiber_g: 6, iron_mg: 1.6, b12_mcg: 1.4, zinc_mg: 2.4, calcium_mg: 380, vit_d_mcg: 0.6 }
  },
  {
    id: "d09",
    category: "dinner",
    name: { es: "Curry tailandés de pollo", en: "Thai chicken curry" },
    servings: 1, prep_min: 25,
    ingredients: [
      { es: "Pechuga de pollo", en: "Chicken breast", qty: 150, unit: "g", aisle: "protein" },
      { es: "Leche de coco en lata", en: "Canned coconut milk", qty: 150, unit: "ml", aisle: "pantry" },
      { es: "Pasta de curry rojo", en: "Red curry paste", qty: 15, unit: "g", aisle: "pantry" },
      { es: "Pimiento rojo", en: "Red bell pepper", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Arroz jazmín cocido", en: "Cooked jasmine rice", qty: 150, unit: "g", aisle: "pantry" }
    ],
    allergens: ["nightshade"],
    diet_tags: ["gluten_free", "dairy_free", "high_protein"],
    nutrition: { kcal: 620, protein_g: 38, carbs_g: 60, fat_g: 24, fiber_g: 4, iron_mg: 2.8, b12_mcg: 0.6, zinc_mg: 2.4, calcium_mg: 60, vit_d_mcg: 0.4 }
  },
  {
    id: "d10",
    category: "dinner",
    name: { es: "Albóndigas de pavo con espagueti", en: "Turkey meatballs with spaghetti" },
    servings: 1, prep_min: 30,
    ingredients: [
      { es: "Pavo molido", en: "Ground turkey", qty: 120, unit: "g", aisle: "protein" },
      { es: "Espagueti integral", en: "Whole-wheat spaghetti", qty: 80, unit: "g", aisle: "pantry" },
      { es: "Salsa marinara", en: "Marinara sauce", qty: 120, unit: "g", aisle: "pantry" },
      { es: "Huevo", en: "Egg", qty: 0.5, unit: "unit", aisle: "protein" },
      { es: "Pan rallado", en: "Breadcrumbs", qty: 20, unit: "g", aisle: "pantry" }
    ],
    allergens: ["gluten", "egg", "nightshade"],
    diet_tags: ["high_protein"],
    nutrition: { kcal: 580, protein_g: 36, carbs_g: 70, fat_g: 14, fiber_g: 9, iron_mg: 4.0, b12_mcg: 1.4, zinc_mg: 3.4, calcium_mg: 90, vit_d_mcg: 0.8 }
  },
  {
    id: "d11",
    category: "dinner",
    name: { es: "Tilapia con limón y arroz", en: "Lemon tilapia with rice" },
    servings: 1, prep_min: 20,
    ingredients: [
      { es: "Filete de tilapia", en: "Tilapia fillet", qty: 150, unit: "g", aisle: "protein" },
      { es: "Arroz blanco cocido", en: "Cooked white rice", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Limón", en: "Lemon", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Brócoli", en: "Broccoli", qty: 100, unit: "g", aisle: "produce" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["fish"],
    diet_tags: ["pescatarian", "gluten_free", "dairy_free", "high_protein"],
    nutrition: { kcal: 460, protein_g: 32, carbs_g: 50, fat_g: 12, fiber_g: 4, iron_mg: 1.4, b12_mcg: 1.6, zinc_mg: 1.4, calcium_mg: 70, vit_d_mcg: 3.0 }
  },
  {
    id: "d12",
    category: "dinner",
    name: { es: "Berenjena al horno con tahini", en: "Baked eggplant with tahini" },
    servings: 1, prep_min: 35,
    ingredients: [
      { es: "Berenjena", en: "Eggplant", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Tahini", en: "Tahini", qty: 20, unit: "g", aisle: "pantry" },
      { es: "Limón", en: "Lemon", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Quinoa", en: "Quinoa", qty: 60, unit: "g", aisle: "pantry" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["sesame", "nightshade"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free"],
    nutrition: { kcal: 460, protein_g: 12, carbs_g: 60, fat_g: 20, fiber_g: 12, iron_mg: 4.0, b12_mcg: 0, zinc_mg: 2.4, calcium_mg: 110, vit_d_mcg: 0 }
  },
  {
    id: "d13",
    category: "dinner",
    name: { es: "Bacalao en salsa verde", en: "Cod in green sauce" },
    servings: 1, prep_min: 25,
    ingredients: [
      { es: "Filete de bacalao", en: "Cod fillet", qty: 150, unit: "g", aisle: "protein" },
      { es: "Patata", en: "Potato", qty: 200, unit: "g", aisle: "produce" },
      { es: "Perejil", en: "Parsley", qty: 15, unit: "g", aisle: "produce" },
      { es: "Ajo", en: "Garlic", qty: 2, unit: "clove", aisle: "produce" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 15, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["fish", "nightshade"],
    diet_tags: ["pescatarian", "gluten_free", "dairy_free", "high_protein", "mediterranean"],
    nutrition: { kcal: 460, protein_g: 32, carbs_g: 44, fat_g: 16, fiber_g: 5, iron_mg: 2.6, b12_mcg: 1.6, zinc_mg: 1.6, calcium_mg: 80, vit_d_mcg: 1.0 }
  },
  {
    id: "d14",
    category: "dinner",
    name: { es: "Chuletas de cerdo con manzana asada", en: "Pork chops with roasted apple" },
    servings: 1, prep_min: 25,
    ingredients: [
      { es: "Chuleta de cerdo", en: "Pork chop", qty: 180, unit: "g", aisle: "protein" },
      { es: "Manzana", en: "Apple", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Cebolla", en: "Onion", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Tomillo", en: "Thyme", qty: 1, unit: "g", aisle: "spices" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" }
    ],
    allergens: [],
    diet_tags: ["gluten_free", "dairy_free", "low_carb", "high_protein"],
    nutrition: { kcal: 480, protein_g: 38, carbs_g: 24, fat_g: 24, fiber_g: 4, iron_mg: 2.0, b12_mcg: 1.2, zinc_mg: 4.0, calcium_mg: 50, vit_d_mcg: 1.0 }
  },
  {
    id: "d15",
    category: "dinner",
    name: { es: "Lasagna de calabacín", en: "Zucchini lasagna" },
    servings: 1, prep_min: 45,
    ingredients: [
      { es: "Calabacín en láminas", en: "Sliced zucchini", qty: 250, unit: "g", aisle: "produce" },
      { es: "Carne molida magra", en: "Lean ground beef", qty: 120, unit: "g", aisle: "protein" },
      { es: "Salsa marinara", en: "Marinara sauce", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Ricotta", en: "Ricotta", qty: 60, unit: "g", aisle: "dairy" },
      { es: "Mozzarella", en: "Mozzarella", qty: 50, unit: "g", aisle: "dairy" }
    ],
    allergens: ["dairy", "nightshade"],
    diet_tags: ["gluten_free", "low_carb", "high_protein"],
    nutrition: { kcal: 540, protein_g: 38, carbs_g: 22, fat_g: 30, fiber_g: 6, iron_mg: 4.0, b12_mcg: 2.4, zinc_mg: 5.0, calcium_mg: 320, vit_d_mcg: 0.6 }
  },
  {
    id: "d16",
    category: "dinner",
    name: { es: "Garbanzos al horno con espinacas", en: "Baked chickpeas with spinach" },
    servings: 1, prep_min: 30,
    ingredients: [
      { es: "Garbanzos cocidos", en: "Cooked chickpeas", qty: 200, unit: "g", aisle: "pantry" },
      { es: "Espinaca fresca", en: "Fresh spinach", qty: 100, unit: "g", aisle: "produce" },
      { es: "Tomate triturado", en: "Crushed tomato", qty: 150, unit: "g", aisle: "pantry" },
      { es: "Pimentón ahumado", en: "Smoked paprika", qty: 2, unit: "g", aisle: "spices" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["nightshade"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free", "high_protein", "mediterranean"],
    nutrition: { kcal: 440, protein_g: 18, carbs_g: 56, fat_g: 16, fiber_g: 14, iron_mg: 6.4, b12_mcg: 0, zinc_mg: 3.0, calcium_mg: 200, vit_d_mcg: 0 }
  },
  {
    id: "d17",
    category: "dinner",
    name: { es: "Risotto de champiñones", en: "Mushroom risotto" },
    servings: 1, prep_min: 30,
    ingredients: [
      { es: "Arroz arborio", en: "Arborio rice", qty: 80, unit: "g", aisle: "pantry" },
      { es: "Champiñones", en: "Mushrooms", qty: 150, unit: "g", aisle: "produce" },
      { es: "Caldo de verduras", en: "Vegetable broth", qty: 400, unit: "ml", aisle: "pantry" },
      { es: "Queso parmesano", en: "Parmesan cheese", qty: 20, unit: "g", aisle: "dairy" },
      { es: "Cebolla", en: "Onion", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Aceite de oliva", en: "Olive oil", qty: 10, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["dairy", "celery"],
    diet_tags: ["vegetarian", "gluten_free", "mediterranean"],
    nutrition: { kcal: 460, protein_g: 14, carbs_g: 70, fat_g: 14, fiber_g: 5, iron_mg: 2.0, b12_mcg: 0.4, zinc_mg: 2.0, calcium_mg: 200, vit_d_mcg: 0.6 }
  },
  {
    id: "d18",
    category: "dinner",
    name: { es: "Ensalada tibia de pollo y boniato", en: "Warm chicken & sweet potato salad" },
    servings: 1, prep_min: 25,
    ingredients: [
      { es: "Pechuga de pollo", en: "Chicken breast", qty: 130, unit: "g", aisle: "protein" },
      { es: "Batata", en: "Sweet potato", qty: 200, unit: "g", aisle: "produce" },
      { es: "Espinaca fresca", en: "Fresh spinach", qty: 60, unit: "g", aisle: "produce" },
      { es: "Vinagreta balsámica", en: "Balsamic vinaigrette", qty: 20, unit: "ml", aisle: "pantry" }
    ],
    allergens: ["sulphite"],
    diet_tags: ["gluten_free", "dairy_free", "high_protein"],
    nutrition: { kcal: 480, protein_g: 32, carbs_g: 50, fat_g: 14, fiber_g: 8, iron_mg: 3.0, b12_mcg: 0.6, zinc_mg: 2.4, calcium_mg: 90, vit_d_mcg: 0.4 }
  },

  // ───────────── SNACKS ─────────────
  {
    id: "s01",
    category: "snack",
    name: { es: "Hummus con bastones de zanahoria", en: "Hummus with carrot sticks" },
    servings: 1, prep_min: 5,
    ingredients: [
      { es: "Hummus", en: "Hummus", qty: 60, unit: "g", aisle: "pantry" },
      { es: "Zanahoria", en: "Carrot", qty: 1, unit: "unit", aisle: "produce" }
    ],
    allergens: ["sesame"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free", "mediterranean"],
    nutrition: { kcal: 200, protein_g: 6, carbs_g: 22, fat_g: 10, fiber_g: 6, iron_mg: 1.6, b12_mcg: 0, zinc_mg: 1.0, calcium_mg: 60, vit_d_mcg: 0 }
  },
  {
    id: "s02",
    category: "snack",
    name: { es: "Manzana con mantequilla de almendras", en: "Apple with almond butter" },
    servings: 1, prep_min: 2,
    ingredients: [
      { es: "Manzana", en: "Apple", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Mantequilla de almendras", en: "Almond butter", qty: 20, unit: "g", aisle: "pantry" }
    ],
    allergens: ["tree_nut"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free"],
    nutrition: { kcal: 240, protein_g: 5, carbs_g: 30, fat_g: 12, fiber_g: 6, iron_mg: 0.8, b12_mcg: 0, zinc_mg: 0.8, calcium_mg: 80, vit_d_mcg: 0 }
  },
  {
    id: "s03",
    category: "snack",
    name: { es: "Yogur natural con miel", en: "Plain yogurt with honey" },
    servings: 1, prep_min: 2,
    ingredients: [
      { es: "Yogur natural", en: "Plain yogurt", qty: 170, unit: "g", aisle: "dairy" },
      { es: "Miel", en: "Honey", qty: 8, unit: "g", aisle: "pantry" }
    ],
    allergens: ["dairy"],
    diet_tags: ["vegetarian", "gluten_free"],
    nutrition: { kcal: 180, protein_g: 9, carbs_g: 24, fat_g: 5, fiber_g: 0, iron_mg: 0.1, b12_mcg: 0.8, zinc_mg: 1.0, calcium_mg: 220, vit_d_mcg: 0.2 }
  },
  {
    id: "s04",
    category: "snack",
    name: { es: "Mix de frutos secos y semillas", en: "Nut & seed mix" },
    servings: 1, prep_min: 1,
    ingredients: [
      { es: "Almendras", en: "Almonds", qty: 15, unit: "g", aisle: "pantry" },
      { es: "Pipas de calabaza", en: "Pumpkin seeds", qty: 10, unit: "g", aisle: "pantry" },
      { es: "Pasas", en: "Raisins", qty: 10, unit: "g", aisle: "produce" }
    ],
    allergens: ["tree_nut", "sulphite"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free"],
    nutrition: { kcal: 200, protein_g: 6, carbs_g: 16, fat_g: 13, fiber_g: 3, iron_mg: 1.6, b12_mcg: 0, zinc_mg: 1.4, calcium_mg: 50, vit_d_mcg: 0 }
  },
  {
    id: "s05",
    category: "snack",
    name: { es: "Edamame con sal marina", en: "Edamame with sea salt" },
    servings: 1, prep_min: 8,
    ingredients: [
      { es: "Edamame", en: "Edamame", qty: 120, unit: "g", aisle: "frozen" },
      { es: "Sal marina", en: "Sea salt", qty: 1, unit: "g", aisle: "spices" }
    ],
    allergens: ["soy"],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free", "high_protein"],
    nutrition: { kcal: 150, protein_g: 13, carbs_g: 12, fat_g: 6, fiber_g: 6, iron_mg: 2.4, b12_mcg: 0, zinc_mg: 1.4, calcium_mg: 80, vit_d_mcg: 0 }
  },
  {
    id: "s06",
    category: "snack",
    name: { es: "Tostada de arroz con aguacate", en: "Rice cake with avocado" },
    servings: 1, prep_min: 3,
    ingredients: [
      { es: "Tortita de arroz", en: "Rice cake", qty: 2, unit: "unit", aisle: "pantry" },
      { es: "Aguacate", en: "Avocado", qty: 0.5, unit: "unit", aisle: "produce" },
      { es: "Sal", en: "Salt", qty: 1, unit: "g", aisle: "spices" }
    ],
    allergens: [],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free"],
    nutrition: { kcal: 200, protein_g: 3, carbs_g: 22, fat_g: 11, fiber_g: 5, iron_mg: 0.5, b12_mcg: 0, zinc_mg: 0.6, calcium_mg: 20, vit_d_mcg: 0 }
  },
  {
    id: "s07",
    category: "snack",
    name: { es: "Plátano con mantequilla de girasol", en: "Banana with sunflower butter" },
    servings: 1, prep_min: 2,
    ingredients: [
      { es: "Plátano", en: "Banana", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Mantequilla de girasol", en: "Sunflower seed butter", qty: 15, unit: "g", aisle: "pantry" }
    ],
    allergens: [],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free"],
    nutrition: { kcal: 200, protein_g: 4, carbs_g: 30, fat_g: 8, fiber_g: 4, iron_mg: 1.0, b12_mcg: 0, zinc_mg: 0.8, calcium_mg: 30, vit_d_mcg: 0 }
  },
  {
    id: "s08",
    category: "snack",
    name: { es: "Queso cottage con piña", en: "Cottage cheese with pineapple" },
    servings: 1, prep_min: 2,
    ingredients: [
      { es: "Queso cottage", en: "Cottage cheese", qty: 150, unit: "g", aisle: "dairy" },
      { es: "Piña fresca", en: "Fresh pineapple", qty: 100, unit: "g", aisle: "produce" }
    ],
    allergens: ["dairy"],
    diet_tags: ["vegetarian", "gluten_free", "high_protein"],
    nutrition: { kcal: 180, protein_g: 18, carbs_g: 18, fat_g: 4, fiber_g: 1, iron_mg: 0.4, b12_mcg: 0.8, zinc_mg: 0.8, calcium_mg: 130, vit_d_mcg: 0 }
  },
  {
    id: "s09",
    category: "snack",
    name: { es: "Smoothie de proteína de guisante", en: "Pea protein smoothie" },
    servings: 1, prep_min: 3,
    ingredients: [
      { es: "Proteína de guisante en polvo", en: "Pea protein powder", qty: 25, unit: "g", aisle: "pantry" },
      { es: "Bebida de avena", en: "Oat milk", qty: 250, unit: "ml", aisle: "dairy" },
      { es: "Frutos rojos mixtos", en: "Mixed berries", qty: 80, unit: "g", aisle: "produce" }
    ],
    allergens: [],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free", "high_protein"],
    nutrition: { kcal: 260, protein_g: 22, carbs_g: 32, fat_g: 5, fiber_g: 6, iron_mg: 4.0, b12_mcg: 0, zinc_mg: 1.8, calcium_mg: 280, vit_d_mcg: 1.0 }
  },
  {
    id: "s10",
    category: "snack",
    name: { es: "Aceitunas con queso feta", en: "Olives with feta" },
    servings: 1, prep_min: 2,
    ingredients: [
      { es: "Aceitunas verdes", en: "Green olives", qty: 50, unit: "g", aisle: "pantry" },
      { es: "Queso feta", en: "Feta cheese", qty: 40, unit: "g", aisle: "dairy" }
    ],
    allergens: ["dairy"],
    diet_tags: ["vegetarian", "gluten_free", "low_carb", "mediterranean"],
    nutrition: { kcal: 220, protein_g: 7, carbs_g: 4, fat_g: 20, fiber_g: 2, iron_mg: 0.6, b12_mcg: 0.8, zinc_mg: 1.0, calcium_mg: 200, vit_d_mcg: 0.4 }
  },
  {
    id: "s11",
    category: "snack",
    name: { es: "Bolitas energéticas de dátil y cacao", en: "Date-cocoa energy balls" },
    servings: 1, prep_min: 10,
    ingredients: [
      { es: "Dátiles", en: "Dates", qty: 60, unit: "g", aisle: "produce" },
      { es: "Avena en hojuelas (sin gluten)", en: "Gluten-free rolled oats", qty: 25, unit: "g", aisle: "pantry" },
      { es: "Cacao en polvo", en: "Cocoa powder", qty: 5, unit: "g", aisle: "pantry" },
      { es: "Mantequilla de girasol", en: "Sunflower seed butter", qty: 10, unit: "g", aisle: "pantry" }
    ],
    allergens: [],
    diet_tags: ["vegan", "vegetarian", "gluten_free", "dairy_free"],
    nutrition: { kcal: 280, protein_g: 6, carbs_g: 50, fat_g: 7, fiber_g: 6, iron_mg: 2.0, b12_mcg: 0, zinc_mg: 1.4, calcium_mg: 50, vit_d_mcg: 0 }
  },
  {
    id: "s12",
    category: "snack",
    name: { es: "Pera con queso azul (pequeña porción)", en: "Pear with blue cheese (small)" },
    servings: 1, prep_min: 2,
    ingredients: [
      { es: "Pera", en: "Pear", qty: 1, unit: "unit", aisle: "produce" },
      { es: "Queso azul", en: "Blue cheese", qty: 20, unit: "g", aisle: "dairy" }
    ],
    allergens: ["dairy"],
    diet_tags: ["vegetarian", "gluten_free"],
    nutrition: { kcal: 180, protein_g: 6, carbs_g: 26, fat_g: 7, fiber_g: 5, iron_mg: 0.4, b12_mcg: 0.4, zinc_mg: 0.6, calcium_mg: 110, vit_d_mcg: 0.3 }
  }
];

module.exports = { RECIPES };
