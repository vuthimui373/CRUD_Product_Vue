<template>
  <div class="form-section">
    <div class="section-header">
      <h2>Thông tin sản phẩm</h2>
    </div>
    
    <div class="form-content">
      <!-- Hiển thị lỗi validation -->
      <div v-if="error" class="error-message">
        {{ error }}
      </div>
      
      <!-- Hiển thị thông báo thành công -->
      <div v-if="success" class="success-message">
        {{ success }}
      </div>
      
      <form @submit.prevent="handleSubmit">
        <div class="form-row">
          <div class="form-group">
            <label>Tên sản phẩm</label>
            <input 
              v-model="form.name" 
              placeholder="Nhập tên sản phẩm"
              :class="{ 'error': fieldErrors.name }"
              @blur="validateField('name')"
            />
            <span v-if="fieldErrors.name" class="field-error">{{ fieldErrors.name }}</span>
          </div>
          
          <div class="form-group">
            <label>Giá</label>
            <input 
              v-model.number="form.price" 
              type="number"
              placeholder="Nhập giá sản phẩm"
              :class="{ 'error': fieldErrors.price }"
              @blur="validateField('price')"
            />
            <span v-if="fieldErrors.price" class="field-error">{{ fieldErrors.price }}</span>
          </div>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label>Mô tả</label>
            <input 
              v-model="form.description" 
              placeholder="Nhập mô tả sản phẩm"
              :class="{ 'error': fieldErrors.description }"
              @blur="validateField('description')"
            />
            <span v-if="fieldErrors.description" class="field-error">{{ fieldErrors.description }}</span>
          </div>
        </div>
        
        <div class="form-buttons">
          <button type="submit" class="btn-add" :disabled="loading">
            {{ loading ? 'Đang xử lý...' : (form.id ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm') }}
          </button>
          <button type="button" class="btn-reset" @click="reset">Hủy bỏ</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, defineExpose } from 'vue'
import { createProduct, updateProduct } from '@/services/api'

const form = reactive({
  id: null,
  name: '',
  price: '',
  description: ''
})

const error = ref('')
const success = ref('')
const loading = ref(false)
const fieldErrors = reactive({
  name: '',
  price: '',
  description: ''
})

const emit = defineEmits(['submitted'])

// Validation cho từng field
const validateField = (field) => {
  fieldErrors[field] = ''
  
  switch (field) {
    case 'name':
      if (!form.name.trim()) {
        fieldErrors.name = 'Vui lòng nhập tên sản phẩm'
      }
      break
    case 'price':
      if (!form.price) {
        fieldErrors.price = 'Vui lòng nhập giá sản phẩm'
      } else if (form.price <= 0) {
        fieldErrors.price = 'Giá sản phẩm phải lớn hơn 0'
      }
      break
    case 'description':
      if (!form.description.trim()) {
        fieldErrors.description = 'Vui lòng nhập mô tả sản phẩm'
      }
      break
  }
}

// Validation toàn bộ form
const validateForm = () => {
  validateField('name')
  validateField('price')
  validateField('description')
  
  return !fieldErrors.name && !fieldErrors.price && !fieldErrors.description
}

const handleSubmit = async () => {
  error.value = ''
  success.value = ''
  
  // Validation frontend trước
  if (!validateForm()) {
    error.value = 'Vui lòng nhập đầy đủ các trường'
    return
  }
  
  loading.value = true
  
  try {
    if (form.id) {
      await updateProduct(form)
      success.value = 'Cập nhật sản phẩm thành công!'
    } else {
      await createProduct(form)
      success.value = 'Thêm sản phẩm thành công!'
    }
    
  
    setTimeout(() => {
      success.value = ''
    }, 3000)

    reset()
    emit('submitted')
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

const reset = () => {
  form.id = null
  form.name = ''
  form.price = ''
  form.description = ''
  // Reset field errors
  Object.keys(fieldErrors).forEach(key => {
    fieldErrors[key] = ''
  })
}

// Để cha truyền dữ liệu khi sửa
const setForm = (product) => {
  Object.assign(form, product)
  // error.value = ''
  // success.value = ''
  // Reset field errors
  Object.keys(fieldErrors).forEach(key => {
    fieldErrors[key] = ''
  })
}
defineExpose({ setForm })
</script>

<style scoped>
/* Form Section */
.form-section {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
  overflow: hidden;
  width: 100%;
  max-width: 100%;
}

.section-header {
  background: #2196f3;
  color: white;
  padding: 15px 20px;
  width: 100%;
}

.section-header h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 500;
}

.form-content {
  padding: 20px;
  width: 100%;
  box-sizing: border-box;
}

.form-row {
  display: flex;
  gap: 20px;
  margin-bottom: 15px;
  width: 100%;
}

.form-group {
  flex: 1;
  width: 100%;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
  color: #333;
}

.form-group input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

.form-group input.error {
  border-color: #f44336;
}

.field-error {
  color: #f44336;
  font-size: 12px;
  margin-top: 5px;
  display: block;
}

.form-buttons {
  display: flex;
  gap: 10px;
  margin-top: 20px;
  width: 100%;
}

.btn-add {
  background-color: #4caf50;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.btn-add:hover {
  background-color: #45a049;
}

.btn-reset {
  background-color: #ff9800;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.btn-reset:hover {
  background-color: #f57c00;
}

/* Messages */
.error-message {
  background-color: #ffebee;
  color: #c62828;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 15px;
  border: 1px solid #ffcdd2;
  width: 100%;
  box-sizing: border-box;
}

.success-message {
  background-color: #e8f5e8;
  color: #2e7d32;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 15px;
  border: 1px solid #c8e6c9;
  width: 100%;
  box-sizing: border-box;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
