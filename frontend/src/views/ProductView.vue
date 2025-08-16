<template>
    <HeaderComponent />
    <div class="container product-container mt-4" v-if="store.product">
        
        <div class="row">
            <div class="col-md-6 p-3">
                <p><strong>Categoria:</strong> 
                    <router-link :to="{ name: 'Catalog'}" class="categorie-link">
                        <img :src="store.product.category.icon" alt="" class="categorie-icon"/>
                        {{ store.product.category.name }}
                    </router-link>
                </p>
                <img :src="store.product.image" alt="imagem do produto" class="img-fluid rounded"/>
            </div>

            <div class="col-md-6 bg-light p-4 rounded h-100 d-flex flex-column justify-content-center">
                <h1>{{ store.product.name }}</h1>
                <p>{{ store.product.description }}</p>
                <p><strong>Preço:</strong> R$ {{ store.product.price }}</p>
                <p><strong>Disponibilidade:</strong> {{ store.product.stock > 0 ? 'Em estoque' : 'Indisponível' }}</p>
                <button class="btn btn-primary" :disabled="store.product.stock <= 0" @click="store.addProductToCart(store.product)">Adicionar ao carrinho</button>
            </div>
        </div>

    </div>
    <FooterComponent />

</template>

<script setup>

import HeaderComponent from '@/components/HeaderComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';

import { onMounted, watch } from 'vue'
import { useApiStore } from '@/stores/apis';
import { useRoute } from 'vue-router'

const route = useRoute()
const store = useApiStore()

// Função para carregar o Pokémon
const loadProduct = () => {
  const id = route.params.id
  store.getProduct(id)
}

onMounted(() => {
  loadProduct()
})

// Recarregar se a rota mudar (ex: usuário navegando direto para outro produto)
watch(() => route.params.id, () => {
  loadProduct()
})
</script>

<style>

.container product-container img {
    width: 100%;
    height: 10px;
}

.categorie-icon {
    width: 20px; 
    height: 20px; 
    margin-left: 5px;
}

.categorie-link{
    text-decoration: none; 
    color: black;
}

</style>