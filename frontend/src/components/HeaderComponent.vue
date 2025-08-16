<template>
    <nav class="navbar navbar-expand-lg py-4">
        <div class="container-fluid">
            <router-link class="navbar-brand" :to="{ name: 'Home' }" style="color: #fff; text-decoration: none;">
                <i class="bi bi-house"></i>
                Comercial Santa Cruz
            </router-link>
            
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarSupportedContent">

                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item">
                        <router-link class="my-link" :to="{ name: 'Home' }">Home</router-link>
                    </li>
                    
                    <li class="nav-item">
                        <router-link class="my-link" :to="{ name: 'Catalog' }">Products</router-link>
                    </li>

                    <li class="nav-item">
                        <router-link class="my-link" :to="{ name: 'ContactView' }">Contact</router-link>
                    </li>
                </ul>

                <router-link :to="{ name:'CarrinhoView' }" class="my-link cart-link me-2 mt-2 p-1 d-flex justify-content-space-between" >
                    <p class="me-1">{{ total_quantity }}</p>
                    <i class="bi bi-cart"></i>
                </router-link>

                <form class="d-flex" role="search">
                    <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
                    <button class="btn btn-outline-success" type="submit">Search</button>
                </form>

            </div>
        </div>
    </nav>
</template>

<script setup>

import { useApiStore } from '@/stores/apis.js'
import { computed } from 'vue';

const store = useApiStore()

const total_quantity = computed(() => {
    return store.shoppingcart.reduce((total, item) => total + item.quantity, 0);
});

</script>

<style>

.navbar{
    background-color: #0d0072;
}

.my-link{
    color: rgb(255, 255, 255);  
    border-radius: 5px; 
    margin: 5px;
    text-decoration: none;
}

.my-link:hover {
    color: #d86500; 
}

.navbar i{
    color: #d86500;
}

.navbar button{
    border-color: #ffffff;
    color: rgb(255, 255, 255);
}

.navbar button:hover{
    background-color: rgb(216, 101, 0);
}

</style>