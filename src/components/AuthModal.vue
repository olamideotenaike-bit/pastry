<script setup>
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import { useAuthModal } from '../composables/useAuthModal'

const { isOpen, mode, close, showLogin, showSignup } = useAuthModal()

const loginForm = reactive({ email: '', password: '' })
const signupForm = reactive({ name: '', email: '', password: '', confirm: '' })
const signedIn = ref(false)
const created = ref(false)

const mismatch = computed(
  () => signupForm.confirm.length > 0 && signupForm.password !== signupForm.confirm,
)

function reset() {
  loginForm.email = ''
  loginForm.password = ''
  signupForm.name = ''
  signupForm.email = ''
  signupForm.password = ''
  signupForm.confirm = ''
  signedIn.value = false
  created.value = false
}

function onLogin() {
  signedIn.value = true
}

function onSignup() {
  if (mismatch.value) return
  created.value = true
}

function onKeydown(event) {
  if (event.key === 'Escape' && isOpen.value) close()
}

watch(isOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
  if (open) reset()
})

watch(mode, () => {
  signedIn.value = false
  created.value = false
})

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="overlay"
      role="presentation"
      @click.self="close"
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
      >
        <button class="close" type="button" aria-label="Close" @click="close">
          ×
        </button>

        <form v-if="mode === 'login'" @submit.prevent="onLogin">
          <h1 id="auth-title">Login</h1>
          <p v-if="signedIn" class="thanks">You are signed in. Welcome back.</p>
          <template v-else>
            <label>
              Email
              <input
                v-model="loginForm.email"
                type="email"
                name="email"
                autocomplete="email"
                required
              />
            </label>
            <label>
              Password
              <input
                v-model="loginForm.password"
                type="password"
                name="password"
                autocomplete="current-password"
                required
              />
            </label>
            <button class="cta" type="submit">Login</button>
            <p class="switch">
              New here?
              <button type="button" @click="showSignup">Signup</button>
            </p>
          </template>
        </form>

        <form v-else @submit.prevent="onSignup">
          <h1 id="auth-title">Signup</h1>
          <p v-if="created" class="thanks">Your account is ready. Welcome in.</p>
          <template v-else>
            <label>
              Full name
              <input
                v-model="signupForm.name"
                type="text"
                name="name"
                autocomplete="name"
                required
              />
            </label>
            <label>
              Email
              <input
                v-model="signupForm.email"
                type="email"
                name="email"
                autocomplete="email"
                required
              />
            </label>
            <label>
              Password
              <input
                v-model="signupForm.password"
                type="password"
                name="password"
                autocomplete="new-password"
                minlength="8"
                required
              />
            </label>
            <label>
              Confirm password
              <input
                v-model="signupForm.confirm"
                type="password"
                name="confirm"
                autocomplete="new-password"
                minlength="8"
                required
              />
            </label>
            <p v-if="mismatch" class="error">Passwords do not match.</p>
            <button class="cta" type="submit">Signup</button>
            <p class="switch">
              Already have an account?
              <button type="button" @click="showLogin">Login</button>
            </p>
          </template>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(44, 24, 16, 0.45);
}

.modal {
  position: relative;
  width: min(420px, 100%);
  background: var(--white);
  padding: 32px;
  border-radius: 24px;
  box-shadow: var(--shadow);
}

.close {
  position: absolute;
  top: 12px;
  right: 14px;
  width: 36px;
  height: 36px;
  border: 0;
  background: transparent;
  color: var(--chocolate);
  font-size: 1.6rem;
  line-height: 1;
  cursor: pointer;
}

h1 {
  margin: 0 0 22px;
  font-size: 2.2rem;
  text-align: center;
}

label {
  display: grid;
  gap: 6px;
  margin-bottom: 14px;
  font-size: 0.92rem;
  color: var(--chocolate);
}

input {
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 10px 12px;
  background: var(--cream);
  color: var(--ink);
}

input:focus {
  outline: 2px solid var(--gold);
  outline-offset: 1px;
}

.cta {
  width: 100%;
  border: 0;
  padding: 12px 22px;
  border-radius: 999px;
  background: var(--gold);
  color: var(--chocolate);
  font-weight: 500;
  cursor: pointer;
}

.cta:hover {
  background: var(--gold-hover);
}

.switch {
  margin: 16px 0 0;
  text-align: center;
  font-size: 0.95rem;
}

.switch button {
  border: 0;
  background: none;
  padding: 0;
  color: var(--chocolate);
  font-weight: 600;
  cursor: pointer;
}

.thanks {
  margin: 0;
  text-align: center;
  color: var(--chocolate);
  font-weight: 500;
}

.error {
  margin: 0 0 12px;
  color: #8b2e1a;
  font-size: 0.9rem;
}
</style>
