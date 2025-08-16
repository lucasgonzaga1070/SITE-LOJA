<template>
    <HeaderComponent />
    <div class="catalog-container container mt-4">
        <div class="col-md-12">
            <div class="row-md-3 p-3">
                <hr>
                <form class="d-flex align-items-center">
                    <input type="text" class="form-control me-2" placeholder="...">
                    <select class="form-control me-2">
                        <option disabled selected>Selecione uma categoria</option>
                        <option v-for="cat in store.categories" :key="cat.id" :value="cat.id">
                            {{ cat.name }}
                        </option>
                    </select>
                    <button type="submit" class="btn btn-primary">Filtrar</button>
                </form>
                <hr>
            </div>
            <div class="row-md-9 p-3">
                <div class="container mt-4">
                    <div class="row">
                        <div class="col-md-4 mb-4" v-for="prod in store.products" :key="prod.id">
                            <div class="card h-100 d-flex flex-column">
                                <img :src="prod.image" class="card-img-top" :alt="prod.name" style="height: 250px; object-fit: contain;">
                                <div class="card-body text-center">
                                    <h5 class="card-title">{{ prod.name }}</h5>
                                    <p class="card-text">R$ {{ prod.price }}</p>
                                </div>  
                                <div class="card-footer bg-white border-0 mt-auto d-flex justify-content-center gap-2">
                                    <router-link class="categories-link" :to="{ name: 'ProductView', params: { id: prod.id } }"><button class="btn btn-secondary">Ver Detalhes</button></router-link>
                                    <button class="btn btn-primary" @click="store.addProductToCart(prod)">Adicionar ao carrinho</button>
                                </div>    
                            </div>
                        </div>
                    </div>
                </div>
            </div>  
        </div>
    </div>
    <FooterComponent />
</template>

<script setup>

import HeaderComponent from '@/components/HeaderComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';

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