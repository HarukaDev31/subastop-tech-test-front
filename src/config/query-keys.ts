// ─── SWAPI (external, read-only) ────────────────────────────────────────────

export const personajeKeys = {
  all: ['personajes'] as const,
  lists: () => [...personajeKeys.all, 'list'] as const,
  list: (pagina: number) => [...personajeKeys.lists(), { pagina }] as const,
  details: () => [...personajeKeys.all, 'detail'] as const,
  detail: (id: number) => [...personajeKeys.details(), id] as const,
}

export const planetaKeys = {
  all: ['planetas-swapi'] as const,
  lists: () => [...planetaKeys.all, 'list'] as const,
  list: (pagina: number) => [...planetaKeys.lists(), { pagina }] as const,
  detail: (id: number) => [...planetaKeys.all, 'detail', id] as const,
}

export const naveKeys = {
  all: ['naves-swapi'] as const,
  lists: () => [...naveKeys.all, 'list'] as const,
  list: (pagina: number) => [...naveKeys.lists(), { pagina }] as const,
  detail: (id: number) => [...naveKeys.all, 'detail', id] as const,
}

export const peliculaKeys = {
  all: ['peliculas-swapi'] as const,
  lists: () => [...peliculaKeys.all, 'list'] as const,
  list: (pagina: number) => [...peliculaKeys.lists(), { pagina }] as const,
  detail: (id: number) => [...peliculaKeys.all, 'detail', id] as const,
}

export const especieKeys = {
  all: ['especies-swapi'] as const,
  lists: () => [...especieKeys.all, 'list'] as const,
  list: (pagina: number) => [...especieKeys.lists(), { pagina }] as const,
  detail: (id: number) => [...especieKeys.all, 'detail', id] as const,
}

export const vehiculoKeys = {
  all: ['vehiculos-swapi'] as const,
  lists: () => [...vehiculoKeys.all, 'list'] as const,
  list: (pagina: number) => [...vehiculoKeys.lists(), { pagina }] as const,
  detail: (id: number) => [...vehiculoKeys.all, 'detail', id] as const,
}

// ─── Local DB (CRUD) ─────────────────────────────────────────────────────────

export const planetaLocalKeys = {
  all: ['planetas-local'] as const,
  lists: () => [...planetaLocalKeys.all, 'list'] as const,
  list: (pagina: number, nombre?: string) =>
    [...planetaLocalKeys.lists(), { pagina, nombre }] as const,
  detail: (id: number) => [...planetaLocalKeys.all, 'detail', id] as const,
}

export const peliculaLocalKeys = {
  all: ['peliculas-local'] as const,
  lists: () => [...peliculaLocalKeys.all, 'list'] as const,
  list: (pagina: number, titulo?: string) =>
    [...peliculaLocalKeys.lists(), { pagina, titulo }] as const,
  detail: (id: number) => [...peliculaLocalKeys.all, 'detail', id] as const,
}

export const naveLocalKeys = {
  all: ['naves-local'] as const,
  lists: () => [...naveLocalKeys.all, 'list'] as const,
  list: (pagina: number, nombre?: string) =>
    [...naveLocalKeys.lists(), { pagina, nombre }] as const,
  detail: (id: number) => [...naveLocalKeys.all, 'detail', id] as const,
}

export const especieLocalKeys = {
  all: ['especies-local'] as const,
  lists: () => [...especieLocalKeys.all, 'list'] as const,
  list: (pagina: number, nombre?: string) =>
    [...especieLocalKeys.lists(), { pagina, nombre }] as const,
  detail: (id: number) => [...especieLocalKeys.all, 'detail', id] as const,
}

export const vehiculoLocalKeys = {
  all: ['vehiculos-local'] as const,
  lists: () => [...vehiculoLocalKeys.all, 'list'] as const,
  list: (pagina: number, nombre?: string) =>
    [...vehiculoLocalKeys.lists(), { pagina, nombre }] as const,
  detail: (id: number) => [...vehiculoLocalKeys.all, 'detail', id] as const,
}

export const habitanteLocalKeys = {
  all: ['habitantes-local'] as const,
  lists: () => [...habitanteLocalKeys.all, 'list'] as const,
  list: (pagina: number, nombre?: string) =>
    [...habitanteLocalKeys.lists(), { pagina, nombre }] as const,
  detail: (id: number) => [...habitanteLocalKeys.all, 'detail', id] as const,
}

// ─── Select options (list-all for dropdowns, cached 10 min) ──────────────────

export const selectOptionsKeys = {
  all: ['select-options'] as const,
  planetas: () => [...selectOptionsKeys.all, 'planetas'] as const,
  especies: () => [...selectOptionsKeys.all, 'especies'] as const,
  habitantes: () => [...selectOptionsKeys.all, 'habitantes'] as const,
  peliculas: () => [...selectOptionsKeys.all, 'peliculas'] as const,
  naves: () => [...selectOptionsKeys.all, 'naves'] as const,
  vehiculos: () => [...selectOptionsKeys.all, 'vehiculos'] as const,
}
