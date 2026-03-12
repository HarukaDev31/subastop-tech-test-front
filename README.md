## SWAPI Explorer (Next.js)

App en Next.js (App Router) para explorar datos de **SWAPI** y gestionar entidades en **base local** (CRUD) con UI estilo shadcn.

### Requisitos

- Node.js (recomendado: LTS)
- npm

### Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

### Estructura (feature-oriented)

- **`src/app`**: rutas y páginas (Next App Router)
- **`src/features`**: features por dominio (películas, planetas, naves, etc.)
  - **`components`**: UI específica de la feature
  - **`hooks`**: hooks de estado/datos (React Query, forms)
  - **`services`**: acceso a datos (infra). Idealmente consumidos desde hooks/usecases, no desde UI
- **`src/shared`**: UI reutilizable, utilidades, servicios compartidos

### Reglas de arquitectura (Cursor)

Este repo incluye reglas en **`.cursor/rules/`** para mantener la arquitectura:

- **No importar `services` desde componentes UI**. Patrón recomendado: UI → hooks → (usecases) → services.

### Notas

- Tailwind v4 + shadcn: los estilos están centralizados en `src/app/globals.css`.
