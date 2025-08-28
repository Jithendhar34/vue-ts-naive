import { createApp, h } from 'vue'
import App from './App.vue'
import { create, NButton, NCard, NInput, NDataTable, NIcon, NMessageProvider } from 'naive-ui'

const app = createApp({
  render: () =>
    h(NMessageProvider, null, {
      default: () => h(App)
    })
})

const naive = create({
  components: [NButton, NCard, NInput, NDataTable, NIcon, NMessageProvider]
})

app.use(naive).mount('#app')
