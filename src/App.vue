<script setup>
import AppNavbar from './components/AppNavbar.vue'
import AuthModal from './components/AuthModal.vue'
</script>

<template>
  <AppNavbar />
  <main>
    <RouterView />
  </main>
  <AuthModal />
</template>
