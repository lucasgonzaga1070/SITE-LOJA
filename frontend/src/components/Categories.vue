<template>
  <div class="categories-container m-4">
    <!-- Título centralizado -->
    <h2 class="categories-title text-center mb-4">Shop By Category</h2>

    <!-- Cards lado a lado -->
    <div class="categories-cards d-flex flex-wrap justify-content-center gap-3">
      <div class="card categories-card" style="width: 18rem;" v-for="cat in store.categories" :key="cat.id">
        <router-link class="categories-link" :to="{ name: 'Catalog', params: { id: cat.id } }" style="text-decoration: none; color: black">
          <img :src="cat.icon" class="card-img-top" alt="...">
          <div class="card-body">
            <h5 class="card-title text-center">{{ cat.name }}</h5>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>


<script setup>

import { onMounted, reactive, ref } from 'vue'
import { useApiStore } from '@/stores/apis.js'
import { useRoute } from 'vue-router'

const route = useRoute()
const store = useApiStore()

// Função para carregar as transações
const loadProducts = () => {
  store.getProducts()
}

onMounted(() => {
  loadProducts()
})

</script>

<style>

</style>    