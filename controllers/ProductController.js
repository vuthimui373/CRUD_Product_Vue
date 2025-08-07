const ProductModel = require('../models/ProductModel');

exports.getAll = (req, res) => {
  ProductModel.getAll((err, rows) => {
    if (err) return res.status(500).send(err);
    res.json(rows);
  });
};

exports.create = (req, res) => {
  const { name, price, description } = req.body;
  ProductModel.create(name, price, description, (err, result) => {
    if (err) {
      console.error('Lỗi khi thêm sản phẩm:', err);
      return res.status(500).json({ error: 'Thêm sản phẩm thất bại' });
    }
    res.status(201).json({
      message: 'Thêm sản phẩm thành công',
      productId: result.insertId
    });
  });
};


exports.update = (req, res) => {
  const id = req.body.id;
  ProductModel.update(id, req.body, (err) => {
    if (err) return res.status(500).json({ error: 'Cập nhật thất bại' });
    res.json({ message: 'Cập nhật thành công', id });
  });
};

exports.delete = (req, res) => {
  const id = req.body.id;
  ProductModel.delete(id, (err) => {
    if (err) return res.status(500).json({ error: 'Xóa thất bại' });
    res.json({ message: 'Đã xóa thành công' });
  });
};
