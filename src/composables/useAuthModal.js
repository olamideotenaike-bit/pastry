import { ref } from 'vue'

const isOpen = ref(false)
const mode = ref('login')

export function useAuthModal() {
  function open(next = 'login') {
    mode.value = next
    isOpen.value = true
  }

  function close() {
    isOpen.value = false
  }

  function showLogin() {
    mode.value = 'login'
  }

  function showSignup() {
    mode.value = 'signup'
  }

  return { isOpen, mode, open, close, showLogin, showSignup }
}
