// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import ProductView from '@/views/ProductView.vue'
import CarrinhoView from '@/views/CarrinhoView.vue'
import Catalog from '@/views/Catalog.vue'
import ContactView from '@/views/Contact.View.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/product/:id', name: 'ProductView', component: ProductView, props: true },
  { path: '/carrinho', name: 'CarrinhoView', component: CarrinhoView, props: true },
  { path: '/catalog/:id?', name: 'Catalog', component: Catalog, props: true },
  { path: '/contact', name: 'ContactView', component: ContactView, props: true },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
