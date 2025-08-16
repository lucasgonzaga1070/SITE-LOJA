<template>
    <div class="home-container">
        <HeaderComponent />
        <Banner />
        <Categories />
        <FeaturedProducts />
        <FooterComponent />
    </div>

</template>

<script setup>

import Banner from '@/components/Banner.vue';
import Categories from '@/components/Categories.vue';
import FeaturedProducts from '@/components/FeaturedProducts.vue';
import HeaderComponent from '@/components/HeaderComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';

</script>

<style>



</style>