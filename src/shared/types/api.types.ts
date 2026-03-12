/**
 * API response types — two flavours:
 *
 * EXTERNA (API Externa / SWAPI): Rutas /api/swapi/* — respuestas en español.
 *   - success, datos[], total, siguiente, anterior (listas)
 *   - success, datos: { nombre, altura, peso, ... } (detalle)
 *
 * LOCAL (Base Local): Rutas /api/planetas, /api/peliculas, etc. — respuestas en inglés.
 *   - success, data[], meta: { total, per_page, current_page, last_page }
 *   - success, data: { name, climate, ... }, message?
 */

// ─── External SWAPI responses (Spanish keys from DTOs) ──────────────────────

/** Single-resource response from SWAPI routes — uses Spanish `datos` key */
export interface SwapiResponse<T> {
  success: boolean
  datos: T
}

/** Paginated response from SWAPI routes — uses Spanish keys + cursor pagination */
export interface SwapiPaginatedResponse<T> {
  success: boolean
  total: number
  siguiente: string | null
  anterior: string | null
  datos: T[]
}

// ─── Local DB responses (English keys from Eloquent resources) ───────────────

/** Single-resource response from local CRUD routes — uses English `data` key */
export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export interface MetaResponse {
  total: number
  per_page: number
  current_page: number
  last_page: number
}

/** Paginated response from local CRUD routes — uses English keys + meta object */
export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  meta: MetaResponse
}
