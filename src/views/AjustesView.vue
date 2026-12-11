<script setup>
import BackupPanel from '@/components/BackupPanel.vue'
import OfficialDaysPanel from '@/components/OfficialDaysPanel.vue'
</script>

<template>
  <section class="panel" aria-labelledby="ajustes-title">
    <h1 id="ajustes-title">Ajustes</h1>
    <OfficialDaysPanel />
    <hr class="ajustes__sep" />
    <BackupPanel />
  </section>
</template>

<style scoped>
.ajustes__sep {
  margin: var(--space-5) 0;
  border: 0;
  border-top: 2px solid var(--color-border);
  opacity: 0.35;
}
</style>
