<template>
  <div class="banner-container d-flex justify-content-center align-items-center" style="height: 50vh;">
    <div class="banner-content text-center">
      <h1 class="banner-title">Welcome to Our Store</h1>
      <p class="banner-text">Discover amazing products at unbeatable prices!</p>
      <router-link class="my-link" :to="{ name: 'Catalog' }">
        <button class="banner-button">Shop Now</button>
      </router-link>
    </div>
  </div>
</template> 

<script setup>



</script>

<style>

.banner-container {
    background-color: #d86500;
}

.banner-title{
    color: #0d0072;
    font-size: 3rem;
    margin-bottom: 1rem;
}

.banner-text{
    color: #0d0072;
    font-size: 1.5rem;
    margin-bottom: 2rem;
}

.banner-button{
    background-color: #0d0072;
    color: #ffffff;
    border: none;
    padding: 0.75rem 1.5rem;
    font-size: 1.25rem;
    border-radius: 5px;
    cursor: pointer;
    border: 1px solid #0d0072;
}

.banner-button:hover{
    background-color: #d86500;
    color: #0d0072;
}
</style>