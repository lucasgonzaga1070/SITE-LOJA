<template>
    <HeaderComponent />
    <div class="carrinho-container">
        <table class="table table-bordered">
            <thead>
                <tr>
                <th scope="col">Product</th>
                <th scope="col">Price</th>
                <th scope="col">Quantity</th>
                <th scope="col">Total</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="item in store.shoppingcart" :key="item.id">
                    <td>
                        <img :src="item.image" alt="" style="width: 100px; height: 100px; object-fit: cover;">
                        {{ item.name }}
                    </td>
                    <td>{{ item.price }}</td>
                    <td>
                        <div class="btn-group">
                        <button class="btn btn-secondary" :disabled="item.quantity===0" @click="item.quantity--">-</button>
                        <span>{{ item.quantity }}</span>
                        <button class="btn btn-secondary" @click="item.quantity++">+</button>
                        </div>
                    </td>
                    <td>R$ {{ (item.price * item.quantity).toFixed(2) }}</td>
                </tr>
            </tbody>
            <tfoot>
                <tr>
                    <td colspan="2" class="text-end">Subtotal:</td>
                    <td>R$ {{ total_value }}</td>
                    <td><router-link><button class="btn btn-primary">Finalizar compra</button></router-link></td>
                </tr>
            </tfoot>
        </table>
    </div>
    <FooterComponent />
</template>

<script setup>

import HeaderComponent from '@/components/HeaderComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';
import { useApiStore } from '@/stores/apis.js'
import { computed, onMounted, ref } from 'vue'

const store = useApiStore()

const total_value = computed(() => {
  return store.shoppingcart
    .map(item => Number(item.price) * item.quantity)
    .reduce((sum, price) => sum + price, 0)
    .toFixed(2) // Formata para duas casas decimais
})


</script>

<style>

span {
    margin: 0 10px;
}

</style>