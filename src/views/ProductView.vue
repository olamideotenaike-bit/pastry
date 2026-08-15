<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <section class="page">
    <h1>Product</h1>
    <p v-if="route.query.q">Showing results for “{{ route.query.q }}”.</p>
    <p v-else>Pastry products will be listed here.</p>
  </section>
</template>
