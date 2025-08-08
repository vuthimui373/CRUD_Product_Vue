<template>
  <div class="container">
    <h2>Quản lý sản phẩm</h2>
    <!-- ProductForm component ở phía trên -->
    <ProductForm 
      ref="productFormRef"
      @submitted="onFormSubmitted" 
    />
    
    <!-- ProductList component ở phía dưới -->
    <ProductList 
      ref="productListRef"
      @edit="onEditProduct"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ProductForm from '@/components/ProductForm.vue'
import ProductList from '@/components/ProductList.vue'

const productFormRef = ref(null)
const productListRef = ref(null)

// Khi form submit thành công, reload danh sách
const onFormSubmitted = () => {
  productListRef.value?.fetchProducts()
}

// Khi click nút sửa trong danh sách
const onEditProduct = (product) => {
  productFormRef.value?.setForm(product)
}
</script>

<style scoped>
.container {
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 20px;
  font-family: Arial, sans-serif;
  box-sizing: border-box;
}

h2 {
  margin-bottom: 20px;
  color: #333;
  font-size: 24px;
  font-weight: 600;
  text-align: center;
}
</style>
