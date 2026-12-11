<script setup>
import AppIcon from '@/components/AppIcon.vue'
import BackupPanel from '@/components/BackupPanel.vue'
import OfficialDaysPanel from '@/components/OfficialDaysPanel.vue'

const GITHUB_URL = 'https://github.com/HenriquezDiego/CheckPeso'
</script>

<template>
  <section class="panel" aria-labelledby="ajustes-title">
    <h1 id="ajustes-title">Ajustes</h1>
    <OfficialDaysPanel />
    <hr class="ajustes__sep" />
    <BackupPanel />

    <p class="ajustes__credit">
      <a
        class="ajustes__github"
        :href="GITHUB_URL"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ver código en GitHub"
      >
        <AppIcon name="github" :size="16" />
        <span>Código en GitHub</span>
      </a>
    </p>
  </section>
</template>

<style scoped>
.ajustes__sep {
  margin: var(--space-5) 0;
  border: 0;
  border-top: 2px solid var(--color-border);
  opacity: 0.35;
}

.ajustes__credit {
  margin: var(--space-5) 0 0;
  text-align: center;
}

.ajustes__github {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--color-text-muted);
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  opacity: 0.72;
  transition: opacity 140ms ease, color 140ms ease;
}

.ajustes__github:hover {
  opacity: 1;
  color: var(--color-text);
}

.ajustes__github:focus-visible {
  outline: 3px solid var(--color-focus);
  outline-offset: 4px;
  border-radius: 6px;
  opacity: 1;
}
</style>
