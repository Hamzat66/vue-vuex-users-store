

import { createApp } from 'vue'
import App from './App.vue'
import store from './store'


const app = createApp(App)//создание приложения
app.use(store)// покдл хранилища к проекту
app.mount("#app")
