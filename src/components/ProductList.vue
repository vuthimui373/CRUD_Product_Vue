<template>
  <div>
    <h2>Danh sách sản phẩm</h2>
    <ul>
      <li v-for="product in products" :key="product.id">
        <strong>{{ product.name }}</strong> - {{ product.price }}đ
        <br />
        <em>{{ product.description }}</em><br />
        <button @click="$emit('edit', product)">Sửa</button>
        <button @click="remove(product.id)">Xoá</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { getProducts, deleteProduct } from '@/services/api'

const products = ref([])

const fetchProducts = async () => {
  const res = await getProducts()
  products.value = res.data
}

const remove = async (id) => {
  if (confirm('Xoá sản phẩm này?')) {
    await deleteProduct(id)
    fetchProducts()
  }
}

onMounted(fetchProducts)

defineExpose({ fetchProducts }) // Để form gọi lại reload sau khi thêm/sửa
</script>
