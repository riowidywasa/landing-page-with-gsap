import { createRouter, createWebHistory } from 'vue-router'

// Import komponen halaman
import AboutUs from '../pages/About-us.vue'

const routes = [
  { path: '/', name: 'About', component: AboutUs },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
