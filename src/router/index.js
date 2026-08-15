import { createRouter, createWebHistory } from 'vue-router'
import { useAuthModal } from '../composables/useAuthModal'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import ProductView from '../views/ProductView.vue'
import ContactView from '../views/ContactView.vue'
import CartView from '../views/CartView.vue'

const { open } = useAuthModal()

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/about', name: 'about', component: AboutView },
    { path: '/product', name: 'product', component: ProductView },
    { path: '/contact', name: 'contact', component: ContactView },
    { path: '/cart', name: 'cart', component: CartView },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to, from) => {
  if (to.path === '/login' || to.path === '/signup') {
    open(to.path === '/signup' ? 'signup' : 'login')
    return from.name ? false : { path: '/' }
  }
})

export default router
