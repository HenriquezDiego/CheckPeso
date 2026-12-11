<script setup>
import AppIcon from '@/components/AppIcon.vue'
import { useSettings } from '@/composables/useSettings'

const {
  weekdayOptions,
  isOfficialDaySelected,
  toggleOfficialWeekday,
  officialWeekdays,
  officialLegendLabel,
} = useSettings()
</script>

<template>
  <section class="days" aria-labelledby="days-title">
    <h2 id="days-title" class="h2">Días a registrar</h2>
    <p class="days__help">
      Toca los días de control. Se marcan en rojo en el calendario.
    </p>

    <div class="days__week" role="group" aria-label="Días de la semana">
      <button
        v-for="opt in weekdayOptions"
        :key="opt.day"
        type="button"
        class="days__chip"
        :class="{ 'days__chip--on': isOfficialDaySelected(opt.day) }"
        :aria-pressed="isOfficialDaySelected(opt.day)"
        :aria-label="`${opt.full}${isOfficialDaySelected(opt.day) ? ', seleccionado' : ''}`"
        :disabled="isOfficialDaySelected(opt.day) && officialWeekdays.length <= 1"
        @click="toggleOfficialWeekday(opt.day)"
      >
        <span class="days__letter">{{ opt.short }}</span>
        <span class="days__mark" aria-hidden="true">
          <AppIcon
            v-if="isOfficialDaySelected(opt.day)"
            name="blood"
            :size="16"
          />
        </span>
      </button>
    </div>

    <p class="days__summary" aria-live="polite">
      <span class="days__summary-label">Activos:</span>
      <span class="days__summary-value">{{ officialLegendLabel }}</span>
    </p>
  </section>
</template>

<style scoped>
.days {
  margin-top: var(--space-2);
}

.days__help {
  margin: 0 0 var(--space-3);
  font-size: var(--fs-base);
  color: var(--color-text-muted);
}

.days__week {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 0.4rem;
  padding: var(--space-3);
  border: 2px solid color-mix(in srgb, var(--color-border) 35%, transparent);
  border-radius: calc(var(--radius) + 4px);
  background:
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--color-official) 8%, #fff) 0%,
      var(--color-surface) 55%
    );
}

.days__chip {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.2rem;
  min-height: 4.25rem;
  margin: 0;
  padding: 0.45rem 0.15rem 0.4rem;
  border: 2px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-surface);
  color: var(--color-text);
  font-family: inherit;
  cursor: pointer;
  touch-action: manipulation;
  transition:
    background 140ms ease,
    border-color 140ms ease,
    color 140ms ease,
    transform 120ms ease,
    box-shadow 140ms ease;
}

.days__letter {
  font-size: clamp(0.78rem, 2.8vw, 0.95rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.01em;
}

.days__mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.15rem;
  height: 1.15rem;
  opacity: 0;
  transform: scale(0.7);
  transition:
    opacity 140ms ease,
    transform 140ms ease;
}

.days__chip--on {
  border-width: 3px;
  border-color: var(--color-official-border);
  background: var(--color-official);
  color: var(--color-official-text);
  box-shadow:
    0 4px 0 color-mix(in srgb, var(--color-official-border) 70%, #000),
    0 8px 16px color-mix(in srgb, var(--color-official) 28%, transparent);
}

.days__chip--on .days__letter {
  font-size: clamp(0.85rem, 3vw, 1.05rem);
}

.days__chip--on .days__mark {
  opacity: 1;
  transform: scale(1);
}

.days__chip:hover:not(:disabled) {
  filter: brightness(0.98);
}

.days__chip:active:not(:disabled) {
  transform: translateY(1px) scale(0.97);
}

.days__chip--on:active:not(:disabled) {
  box-shadow:
    0 2px 0 color-mix(in srgb, var(--color-official-border) 70%, #000),
    0 4px 10px color-mix(in srgb, var(--color-official) 22%, transparent);
}

.days__chip:disabled {
  opacity: 0.85;
  cursor: not-allowed;
}

.days__chip:focus-visible {
  outline: 4px solid var(--color-focus);
  outline-offset: 3px;
}

.days__summary {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem 0.55rem;
  margin: var(--space-3) 0 0;
  padding: 0.7rem 0.9rem;
  border-radius: var(--radius);
  background: color-mix(in srgb, var(--color-official) 10%, #fff);
  border: 2px solid color-mix(in srgb, var(--color-official) 28%, transparent);
  color: var(--color-text);
  font-size: var(--fs-base);
}

.days__summary-label {
  font-weight: 700;
  color: var(--color-text-muted);
}

.days__summary-value {
  font-weight: 800;
  color: var(--color-official-border);
}

@media (max-width: 380px) {
  .days__week {
    gap: 0.28rem;
    padding: var(--space-2);
  }

  .days__chip {
    min-height: 3.75rem;
    border-radius: 12px;
  }
}
</style>
