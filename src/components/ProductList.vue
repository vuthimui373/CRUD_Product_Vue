<template>
  <div class="table-section">
    <div class="section-header">
      <h2>Danh sách sản phẩm</h2>
    </div>
    
    <div class="table-content">
      <!-- Hiển thị lỗi -->
      <div v-if="error" class="error-message">
        {{ error }}
      </div>
      
      <!-- Hiển thị thông báo thành công -->
      <div v-if="success" class="success-message">
        {{ success }}
      </div>
      
      <table>
        <thead>
          <tr>
            <th>ID</th>   
            <th>Tên sản phẩm</th>
            <th>Giá</th>
            <th>Mô tả</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(product, index) in products" :key="product.id">
            <td>{{ index + 1 }}</td>
            <td>{{ product.name }}</td>
            <td>{{ product.price }} đồng</td>
            <td>{{ product.description }}</td>
            <td>
              <button @click="$emit('edit', product)" class="btn-edit">Sửa</button>
              <button @click="showDeleteModal(product)" class="btn-delete">Xóa</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <!-- Modal xác nhận xóa -->
    <div v-if="showModal" class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <h3>Xác nhận xóa</h3>
        <p>Bạn có chắc chắn muốn xóa sản phẩm <strong>"{{ productToDelete?.name }}"</strong>?</p>
        <div class="modal-buttons">
          <button @click="confirmDelete" class="delete-btn">
            {{ loading ? 'Deleting...' : 'Delete' }}
          </button>
          <button @click="closeModal" class="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { getProducts, deleteProduct } from '@/services/api'

const products = ref([])
const error = ref('')
const success = ref('')
const loading = ref(false)
const showModal = ref(false)
const productToDelete = ref(null)

const fetchProducts = async () => {
  try {
    error.value = ''
    const res = await getProducts()
    products.value = res.data || res
  } catch (err) {
    error.value = err.message
  }
}

const showDeleteModal = (product) => {
  productToDelete.value = product
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  productToDelete.value = null
}

const confirmDelete = async () => {
  if (!productToDelete.value) return
  
  loading.value = true
  // error.value = ''
  // success.value = ''
  
  try {
    await deleteProduct(productToDelete.value.id)
    success.value = 'Đã xóa sản phẩm thành công!'
    
    // Tự động ẩn thông báo thành công sau 3 giây
    setTimeout(() => {
      success.value = ''
    }, 3000)
    
    await fetchProducts()
    closeModal()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

onMounted(fetchProducts)

defineExpose({ fetchProducts })
</script>

<style scoped>
/* Table Section */
.table-section {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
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

.table-content {
  padding: 20px;
  overflow-x: auto;
  width: 100%;
  box-sizing: border-box;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  min-width: 100%;
}

thead {
  background-color: #f5f5f5;
}

th, td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

th {
  font-weight: 600;
  color: #333;
}

td {
  color: #666;
}

.btn-edit {
  background-color: #2196f3;
  color: white;
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  margin-right: 5px;
}

.btn-edit:hover {
  background-color: #1976d2;
}

.btn-delete {
  background-color: #f44336;
  color: white;
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.btn-delete:hover {
  background-color: #d32f2f;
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

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  max-width: 400px;
  width: 90%;
}

.modal-content h3 {
  margin: 0 0 15px 0;
  color: #333;
  font-size: 18px;
}

.modal-content p {
  margin: 0 0 20px 0;
  color: #666;
  line-height: 1.5;
}

.modal-buttons {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.delete-btn {
  background-color: #f44336;
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.delete-btn:hover {
  background-color: #d32f2f;
}

.cancel-btn {
  background-color: #9e9e9e;
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.cancel-btn:hover {
  background-color: #757575;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
