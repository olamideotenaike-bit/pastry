<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthModal } from '../composables/useAuthModal'

const route = useRoute()
const router = useRouter()
const { open } = useAuthModal()
const menuOpen = ref(false)
const searchQuery = ref('')
const cartCount = ref(0)

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/product', label: 'Product' },
  { to: '/contact', label: 'Contact us' },
]

const isActive = (path) => route.path === path

function closeMenu() {
  menuOpen.value = false
}

function openAuth(mode) {
  open(mode)
  closeMenu()
}

function submitSearch() {
  const query = searchQuery.value.trim()
  router.push({ name: 'product', query: query ? { q: query } : {} })
  closeMenu()
}

const cartLabel = computed(() =>
  cartCount.value ? `Cart, ${cartCount.value} items` : 'Cart, empty',
)
</script>

<template>
  <header class="navbar">
    <div class="navbar-inner" :class="{ 'is-open': menuOpen }">
      <RouterLink to="/" class="brand" @click="closeMenu">
        <span class="brand-mark">F</span>
        <span class="brand-name">Flourio Bakerys</span>
      </RouterLink>

      <nav class="nav-links" aria-label="Main">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="nav-link"
          :class="{ active: isActive(link.to) }"
          @click="closeMenu"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <form class="search" role="search" @submit.prevent="submitSearch">
        <label class="sr-only" for="site-search">Search pastries</label>
        <input
          id="site-search"
          v-model="searchQuery"
          type="search"
          placeholder="Search"
        />
        <button type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
        </button>
      </form>

      <div class="actions">
        <button class="btn btn-ghost" type="button" @click="openAuth('login')">
          Login
        </button>
        <button class="btn btn-gold" type="button" @click="openAuth('signup')">
          Signup
        </button>
      </div>

      <RouterLink class="cart" to="/cart" :aria-label="cartLabel" @click="closeMenu">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 7h15l-1.4 8.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.6L5 4H2" />
          <circle cx="9" cy="20" r="1.4" />
          <circle cx="18" cy="20" r="1.4" />
        </svg>
        <span v-if="cartCount" class="badge">{{ cartCount }}</span>
      </RouterLink>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-label="Toggle menu"
        @click="menuOpen = !menuOpen"
      >
        <span />
        <span />
        <span />
      </button>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 30;
  background: rgba(250, 246, 240, 0.94);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.navbar-inner {
  width: min(1180px, calc(100% - 32px));
  margin: 0 auto;
  min-height: 76px;
  display: flex;
  align-items: center;
  gap: 20px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.brand-mark {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--chocolate);
  color: var(--gold);
  font-family: var(--serif);
  font-size: 1.25rem;
  font-weight: 700;
}

.brand-name {
  font-family: var(--serif);
  font-size: 1.45rem;
  color: var(--ink);
  font-weight: 600;
  white-space: nowrap;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-link {
  padding: 8px 12px;
  border-radius: 999px;
  color: var(--chocolate);
  font-size: 0.95rem;
  font-weight: 500;
}

.nav-link:hover,
.nav-link.active {
  background: var(--cream-dark);
  color: var(--ink);
}

.nav-link.active {
  box-shadow: inset 0 -2px 0 var(--gold);
}

.search {
  margin-left: auto;
  display: flex;
  align-items: center;
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 4px 4px 4px 14px;
  min-width: 180px;
}

.search input {
  flex: 1;
  border: 0;
  background: transparent;
  color: var(--ink);
  outline: none;
  min-width: 0;
}

.search button {
  width: 34px;
  height: 34px;
  border: 0;
  border-radius: 50%;
  background: var(--gold);
  color: var(--chocolate);
  display: grid;
  place-items: center;
  cursor: pointer;
}

.search svg,
.cart svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  font-size: 0.92rem;
  font-weight: 500;
  cursor: pointer;
}

.btn-ghost {
  color: var(--chocolate);
}

.btn-ghost:hover {
  background: var(--cream-dark);
}

.btn-gold {
  background: var(--gold);
  color: var(--chocolate);
}

.btn-gold:hover {
  background: var(--gold-hover);
}

.cart {
  position: relative;
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: var(--chocolate);
}

.cart:hover {
  background: var(--cream-dark);
}

.badge {
  position: absolute;
  top: 2px;
  right: 2px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--chocolate);
  color: var(--cream);
  font-size: 0.65rem;
  display: grid;
  place-items: center;
}

.menu-toggle {
  display: none;
  width: 40px;
  height: 40px;
  border: 0;
  background: transparent;
  cursor: pointer;
  padding: 10px 8px;
}

.menu-toggle span {
  display: block;
  height: 2px;
  margin: 5px 0;
  background: var(--chocolate);
  border-radius: 2px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}

@media (max-width: 900px) {
  .navbar-inner {
    flex-wrap: wrap;
    min-height: 64px;
    padding: 8px 0;
  }

  .nav-links,
  .search,
  .actions {
    display: none;
  }

  .is-open .nav-links,
  .is-open .search,
  .is-open .actions {
    display: flex;
    width: 100%;
  }

  .is-open .nav-links {
    order: 5;
    flex-direction: column;
    align-items: stretch;
  }

  .is-open .search {
    order: 6;
    margin: 8px 0;
  }

  .is-open .actions {
    order: 7;
    padding-bottom: 12px;
  }

  .cart {
    margin-left: auto;
  }

  .menu-toggle {
    display: block;
  }
}
</style>
