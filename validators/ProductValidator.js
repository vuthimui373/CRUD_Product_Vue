const db = require('../db');

exports.validateCreate = (req, res, next) => {
  const { name, price, description } = req.body;
  if (!name || !price || !description) {
    return res.status(400).json({ error: 'Thiếu thông tin sản phẩm' });
  }
  if (typeof price !== 'number' || price <= 0) {
    return res.status(400).json({ error: 'Giá sản phẩm không hợp lệ' });
  }
  next();
};

exports.validateUpdate = (req, res, next) => {
  const { id, name, price, description } = req.body;
  if (!id) {
    return res.status(400).json({ error: 'Thiếu ID sản phẩm để cập nhật' });
  }
  if (price !== undefined && (typeof price !== 'number' || price <= 0)) {
    return res.status(400).json({ error: 'Giá sản phẩm không hợp lệ' });
  }
  if (!name && !price && !description) {
    return res.status(400).json({ error: 'Cần ít nhất một trường để cập nhật' });
  }
  const sql = 'SELECT id FROM products WHERE id = ?';
  db.query(sql, [id], (err, results) => {
      if (err) {
        console.error('Lỗi truy vấn:', err);
        return res.status(500).json({ error: 'Lỗi server khi kiểm tra ID' });
      }

      if (results.length === 0) {
        return res.status(404).json({ error: 'Sản phẩm không tồn tại' });
      }
      next();
    });
};

exports.validateDelete = (req, res, next) => {
  const { id } = req.body;
  if (!id) {  
    return res.status(400).json({ error: 'Thiếu ID sản phẩm để xóa' });
  }
  const sql = 'SELECT id FROM products WHERE id = ?';
    db.query(sql, [id], (err, results) => {
      if (err) {
        console.error('Lỗi truy vấn:', err);
        return res.status(500).json({ error: 'Lỗi server khi kiểm tra ID' });
      }

      if (results.length === 0) {
        return res.status(404).json({ error: 'Sản phẩm không tồn tại' });
      }
      next();
    });
};
