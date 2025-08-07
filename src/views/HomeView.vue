<template>
  <div>
    <h2>Quản lý sản phẩm</h2>

    <form @submit.prevent="handleSubmit">
      <input v-model="form.name" placeholder="Tên" required />
      <input v-model.number="form.price" placeholder="Giá" required />
      <input v-model="form.description" placeholder="Mô tả" />
      <button type="submit">{{ form.id ? 'Cập nhật' : 'Thêm' }}</button>
    </form>

    <ul>
      <li v-for="product in products" :key="product.id">
        {{ product.name }} - {{ product.price }}đ
        <button @click="edit(product)">Sửa</button>
        <button @click="remove(product.id)">Xoá</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '@/services/api';

const products = ref([]);
const form = ref({ name: '', price: '', description: '', id: null });

const loadProducts = async () => {
  const res = await api.getAll();
  products.value = res.data;
};

const handleSubmit = async () => {
  if (form.value.id) {
    await api.update(form.value);
  } else {
    await api.create(form.value);
  }
  form.value = { name: '', price: '', description: '', id: null };
  loadProducts();
};

const edit = (product) => {
  form.value = { ...product };
};

const remove = async (id) => {
  await api.delete(id);
  loadProducts();
};

onMounted(() => loadProducts());
</script>
