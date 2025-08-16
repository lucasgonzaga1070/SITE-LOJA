import { defineStore } from 'pinia'
import axios from 'axios'

export const useApiStore = defineStore('api', {
  state: () => ({
    products: [],
    product: null,
    categories: [],
    shoppingcart: [],
    loading: false,
    error: null,
  }),
  
  actions: {
    async getProducts() {
      this.loading = true
      this.error = null
      try {
        const resposta = await axios.get(`http://localhost:8000/api/products/`)
        this.products = resposta.data
        this.categories = resposta.data.map(prod => prod.category).filter((value, index, self) => self.indexOf(value) === index)
      } catch (err) {
        this.error = 'Erro ao buscar transações'
        this.products = null
      } finally {
        this.loading = false
      }
    },

    async getProduct(id) {
      this.loading = true
      this.error = null
      try {
        const resposta = await axios.get(`http://localhost:8000/api/products/${id}`)
        this.product = resposta.data
      } catch (err) {
        this.error = 'Erro ao buscar transações'
        this.product = null
      } finally {
        this.loading = false
      }
    },

    addProductToCart(product) {
      // procura se já existe no carrinho
      const item = this.shoppingcart.find(p => p.id === product.id)
      
      if (item) {
        // se existe, incrementa a quantidade
        item.quantity++
      } else {
        // se não existe, cria o item com quantidade = 1
        this.shoppingcart.push({
          ...product,
          quantity: 1
        })
      }
    },

    async removeProductToCart(product) {
      console.log('Removing product from cart:', product)
      const index = this.shoppingcart.indexOf(product)
      if (index > -1) {
        this.shoppingcart.splice(index, 1)
      }
    },
  }
})