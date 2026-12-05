import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { initializeI18n } from './i18n'

initializeI18n()
createApp(App).use(router).mount('#app')
