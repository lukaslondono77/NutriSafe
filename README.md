# NutriSafe Planner

Planificador de comidas personalizado para alergias y objetivos nutricionales · Personalized meal planner for allergies and nutrition goals.

Una sola app Node + Express con frontend bilingüe ES/EN. **Diseñado para desplegarse gratis en Render** sin base de datos externa: todas las recetas viven en JSON y el perfil del usuario se guarda en `localStorage` del navegador.

## Funciones (MVP)

- **Filtro de seguridad** por alérgenos (16 categorías) y etiquetas dietéticas (vegano, sin gluten, mediterránea, etc.).
- **Generador de plan semanal** que selecciona desayuno / almuerzo / cena (+ snack opcional) optimizando contra tus objetivos diarios de calorías, macros y micronutrientes.
- **Lista de compras automatizada**: consolida ingredientes del plan, los agrupa por pasillo del supermercado y resta los items que ya tengas en la despensa.
- **Tracker nutricional**: muestra el promedio diario del plan vs. tus objetivos para macros (kcal/proteína/carbs/grasa/fibra) y micros (hierro, B12, zinc, calcio, vitamina D).
- **Bilingüe**: switch ES/EN en cualquier momento; recetas, alérgenos y UI traducidos.

## Stack

- Node.js 20 + Express 4
- Frontend: HTML + CSS + JavaScript vanilla (sin build step, sin frameworks)
- Datos: 60+ recetas precargadas en `data/recipes.js` con metadatos de alérgenos, dietas y nutrición
- Persistencia: `localStorage` (perfil) + `sessionStorage` (último plan)

## Correr en local

```bash
npm install
npm start
# abre http://localhost:3000
```

## Desplegar gratis en Render

1. Sube este repositorio a GitHub.
2. Entra a [render.com](https://render.com) y crea una cuenta gratuita.
3. Click en **New → Web Service**, conecta tu repo.
4. Render detecta `render.yaml` automáticamente y configura todo:
   - Plan: **Free**
   - Build: `npm install`
   - Start: `npm start`
5. Click en **Create Web Service**. En 1-2 minutos tendrás una URL pública `https://nutrisafe-planner.onrender.com`.

> El plan free de Render duerme tras 15 min sin tráfico (la primera petición tarda ~30s en despertar). Para producción real, considera el plan Starter (~$7/mes).

## Estructura

```
.
├── package.json
├── render.yaml          # Config de despliegue Render (Free tier)
├── server.js            # Express server + endpoints API
├── data/
│   ├── recipes.js       # 60+ recetas con alérgenos y nutrición
│   └── meta.js          # Catálogo de alérgenos / dietas / objetivos por defecto
└── public/
    ├── index.html
    ├── styles.css
    ├── i18n.js          # Diccionario ES/EN
    └── app.js           # Lógica del cliente
```

## API

| Método | Ruta                  | Descripción                                                       |
| ------ | --------------------- | ----------------------------------------------------------------- |
| GET    | `/api/health`         | Status del servicio.                                              |
| GET    | `/api/meta`           | Catálogos de alérgenos, dietas, pasillos y objetivos por defecto. |
| GET    | `/api/recipes`        | Recetas filtradas. Query: `exclude=`, `diet=`, `category=`.       |
| POST   | `/api/plan`           | Genera plan semanal. Body: `{ excludeAllergens, dietTags, targets, includeSnack, days, seed }`. |
| POST   | `/api/shopping-list`  | Construye lista de compras. Body: `{ plan, lang, pantryItems }`.  |

## Roadmap (ideas para v2)

- Conectar API real de recetas (Spoonacular / Edamam) en un toggle.
- Importar datos de glucosa (CGM) para ajustar carbs en cada comida.
- Autenticación + persistencia con Postgres en Render.
- Exportar plan a PDF / iCal.
- Modo familiar con perfiles múltiples (alergias del niño, dieta del adulto).

## Aviso

Esta app es una herramienta de planificación. **No reemplaza el consejo médico profesional**. Verifica siempre las etiquetas de los productos reales — los datos de alérgenos en recetas son orientativos.

## Licencia

MIT
