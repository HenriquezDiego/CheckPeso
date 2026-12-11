import { createApp } from 'vue'
import { registerSW } from 'virtual:pwa-register'
import App from './App.vue'
import router from './router'
import { useSettings } from './composables/useSettings'
import { bindOfficialWeekdaysResolver } from './utils/dates'
import './assets/main.css'

registerSW({ immediate: true })

const { officialWeekdays } = useSettings()
bindOfficialWeekdaysResolver(() => new Set(officialWeekdays.value))

createApp(App).use(router).mount('#app')
