import { createApp } from 'vue'
import App from './App.vue'
import { setupUi } from './providers/ui'
import { pinia } from './providers/store'
import { router } from './router'
import './styles/main.scss'

const app = createApp(App)

app.use(pinia)
app.use(router)
setupUi(app)

app.mount('#app')
