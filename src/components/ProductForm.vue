<template>
  <div>
    <h2>{{ form.id ? 'Sửa' : 'Thêm' }} sản phẩm</h2>
    <form @submit.prevent="handleSubmit">
      <input v-model="form.name" placeholder="Tên sản phẩm" required />
      <input v-model="form.price" placeholder="Giá" type="number" required />
      <input v-model="form.description" placeholder="Mô tả" required />
      <button type="submit">{{ form.id ? 'Cập nhật' : 'Thêm mới' }}</button>
      <button type="button" v-if="form.id" @click="reset">Hủy</button>
    </form>
  </div>
</template>

<script setup>
import { reactive, defineExpose } from 'vue'
import { createProduct, updateProduct } from '@/services/api'

const form = reactive({
  id: null,
  name: '',
  price: '',
  description: ''
})

const emit = defineEmits(['submitted'])

const handleSubmit = async () => {
  if (form.id) {
    await updateProduct(form)
  } else {
    await createProduct(form)
  }
  reset()
  emit('submitted')
}

const reset = () => {
  form.id = null
  form.name = ''
  form.price = ''
  form.description = ''
}

// Để cha truyền dữ liệu khi sửa
const setForm = (product) => Object.assign(form, product)
defineExpose({ setForm })
</script>
