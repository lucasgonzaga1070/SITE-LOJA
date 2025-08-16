<template>
  <div class="categories-container d-flex justify-content-center align-items-center m-4 flex-column">
    <h2 class="categories-title">Featured Products</h2>

    <div class="container mt-4">
      <div class="row">
        <div class="col-md-4 mb-4" v-for="prod in store.products" :key="prod.id">
          <div class="card h-100 d-flex flex-column">
            <router-link class="categories-link card-text" :to="{ name: 'ProductView', params: { id: prod.id } }" style="text-decoration: none; color: black">
              <img :src="prod.image" class="card-img-top" :alt="prod.name" style="height: 250px; object-fit: contain;">
              <div class="card-body text-center">
                <h5 class="card-title">{{ prod.name }}</h5>
                <p class="card-text">R$ {{ prod.price }}</p>
              </div>
            </router-link>    
          </div>
        </div>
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
.categories-card {
  width: 18rem;
  height: 350px; /* altura fixa para todos */
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.categories-card img {
  max-height: 200px; /* controla a altura da imagem */
  object-fit: contain; /* mantém proporção sem cortar */
}

.product-img {
  width: 150px;      /* largura fixa */
  height: 150px;     /* altura fixa */
  object-fit: cover; /* mantém proporção e corta o excesso */
  border-radius: 8px;
}
</style>    