
const API_BASE = 'http://localhost:3000/products'

// Helper chung cho fetch
async function request(url, options = {}) {
  try {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
    
    const data = await res.json()
    
    if (!res.ok) {
      // Xử lý lỗi validation từ backend
      if (res.status === 400) {
        throw new Error(data.error || 'Dữ liệu không hợp lệ')
      }
      if (res.status === 404) {
        throw new Error(data.error || 'Sản phẩm không tồn tại')
      }
      if (res.status === 500) {
        throw new Error(data.error || 'Lỗi server')
      }
      throw new Error(data.error || 'Lỗi không xác định')
    }
    
    return data
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Không thể kết nối đến server. Vui lòng kiểm tra backend.')
    }
    throw error
  }
}

export const getProducts = () => request(API_BASE)

export const createProduct = (data) =>
  request(API_BASE, {
    method: 'POST',
    body: JSON.stringify(data),
  })


export const updateProduct = (data) =>
  request(API_BASE, {
    method: 'PUT',
    body: JSON.stringify(data),
  })


export const deleteProduct = (id) =>
  request(API_BASE, {
    method: 'DELETE',
    body: JSON.stringify({ id }),
  })
