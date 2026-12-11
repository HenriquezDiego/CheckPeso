import { computed, readonly, ref } from 'vue'
import {
  DEFAULT_OFFICIAL_WEEKDAYS,
  loadSettings,
  saveSettings,
} from '@/storage/settingsStore'
import { WEEKDAY_LABELS, parseDateKey } from '@/utils/dates'

/**
 * Orden de UI: lunes → domingo (como el calendario).
 * Valor = getDay() de JS (0=dom … 6=sáb).
 */
export const WEEKDAY_OPTIONS = [
  { day: 1, short: WEEKDAY_LABELS[0], full: 'Lunes' },
  { day: 2, short: WEEKDAY_LABELS[1], full: 'Martes' },
  { day: 3, short: WEEKDAY_LABELS[2], full: 'Miércoles' },
  { day: 4, short: WEEKDAY_LABELS[3], full: 'Jueves' },
  { day: 5, short: WEEKDAY_LABELS[4], full: 'Viernes' },
  { day: 6, short: WEEKDAY_LABELS[5], full: 'Sábado' },
  { day: 0, short: WEEKDAY_LABELS[6], full: 'Domingo' },
]

const boot = loadSettings()
const officialWeekdays = ref([...boot.officialWeekdays])

function persist(next) {
  const saved = saveSettings(next)
  officialWeekdays.value = [...saved.officialWeekdays]
}

export function useSettings() {
  const officialSet = computed(() => new Set(officialWeekdays.value))

  const officialLegendLabel = computed(() => {
    const selected = WEEKDAY_OPTIONS.filter((opt) =>
      officialSet.value.has(opt.day),
    ).map((opt) => opt.short)

    if (selected.length === 0) return '—'
    if (selected.length === 7) return 'Todos'
    return selected.join(' / ')
  })

  function isOfficialWeekday(date) {
    return officialSet.value.has(date.getDay())
  }

  function isOfficialDateKey(key) {
    if (!key) return false
    return isOfficialWeekday(parseDateKey(key))
  }

  function isOfficialDaySelected(day) {
    return officialSet.value.has(day)
  }

  /** Activa/desactiva un día. No permite dejar la lista vacía. */
  function toggleOfficialWeekday(day) {
    if (!Number.isInteger(day) || day < 0 || day > 6) return

    const set = new Set(officialWeekdays.value)
    if (set.has(day)) {
      if (set.size <= 1) return
      set.delete(day)
    } else {
      set.add(day)
    }

    persist([...set].sort((a, b) => a - b))
  }

  function resetOfficialWeekdays() {
    persist([...DEFAULT_OFFICIAL_WEEKDAYS])
  }

  return {
    officialWeekdays: readonly(officialWeekdays),
    officialLegendLabel,
    weekdayOptions: WEEKDAY_OPTIONS,
    isOfficialWeekday,
    isOfficialDateKey,
    isOfficialDaySelected,
    toggleOfficialWeekday,
    resetOfficialWeekdays,
  }
}
