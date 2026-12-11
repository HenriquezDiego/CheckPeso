/**
 * Preferencias de la app (días de control, etc.).
 * Separado del almacén de pesos para no mezclar esquemas.
 */

export const SETTINGS_KEY = 'checkpeso:settings:v1'
export const SETTINGS_VERSION = 1

/** Por defecto: martes (2) y viernes (5). JS: 0=dom … 6=sáb */
export const DEFAULT_OFFICIAL_WEEKDAYS = [2, 5]

/**
 * @typedef {{
 *   version: number,
 *   updatedAt: string,
 *   officialWeekdays: number[],
 * }} SettingsPayload
 */

/** @returns {SettingsPayload} */
export function createDefaultSettings() {
  return {
    version: SETTINGS_VERSION,
    updatedAt: new Date().toISOString(),
    officialWeekdays: [...DEFAULT_OFFICIAL_WEEKDAYS],
  }
}

/** @param {unknown} value @returns {number[]} */
function normalizeWeekdays(value) {
  if (!Array.isArray(value)) return [...DEFAULT_OFFICIAL_WEEKDAYS]

  const cleaned = [
    ...new Set(
      value
        .map((n) => Number(n))
        .filter((n) => Number.isInteger(n) && n >= 0 && n <= 6),
    ),
  ].sort((a, b) => a - b)

  return cleaned.length > 0 ? cleaned : [...DEFAULT_OFFICIAL_WEEKDAYS]
}

/** @returns {SettingsPayload} */
export function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return createDefaultSettings()

    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return createDefaultSettings()

    return {
      version: SETTINGS_VERSION,
      updatedAt:
        typeof parsed.updatedAt === 'string'
          ? parsed.updatedAt
          : new Date().toISOString(),
      officialWeekdays: normalizeWeekdays(parsed.officialWeekdays),
    }
  } catch {
    return createDefaultSettings()
  }
}

/** @param {number[]} officialWeekdays */
export function saveSettings(officialWeekdays) {
  /** @type {SettingsPayload} */
  const payload = {
    version: SETTINGS_VERSION,
    updatedAt: new Date().toISOString(),
    officialWeekdays: normalizeWeekdays(officialWeekdays),
  }

  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(payload))
  } catch {
    // Quota / modo privado: la app sigue en memoria
  }

  return payload
}
