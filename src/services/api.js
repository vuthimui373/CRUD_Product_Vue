
const API_BASE = 'http://localhost:3000/products'

// Helper chung cho fetch
async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Lỗi không xác định' }))
    throw new Error(error.message || 'Lỗi hệ thống')
  }
  return res.json()
}

export const getProducts = () => request(API_BASE)

export const createProduct = (data) =>
  request(API_BASE, {
    method: 'POST',
    body: JSON.stringify(data),
  })

// Cập nhật sản phẩm
export const updateProduct = (data) =>
  request(API_BASE, {
    method: 'PUT',
    body: JSON.stringify(data),
  })

// Xoá sản phẩm
export const deleteProduct = (id) =>
  request(`${API_BASE}/${id}`, {
    method: 'DELETE',
  })
