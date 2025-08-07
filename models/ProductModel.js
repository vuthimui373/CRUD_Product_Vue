const db = require('../db');
const {validateProduct} = require('../validators/ProductValidator');

exports.getAll = (callback) => {
  db.query('SELECT * FROM products', callback);
};

exports.create = (name, price, description, callback) => {
  const sql = 'INSERT INTO products (name, price, description) VALUES (?, ?, ?)';
  const values = [name.trim(), price, description.trim()];
  db.query(sql, values, callback);
};

exports.update = (id, data, callback) => {
  const fields = [];
  const values = [];

  if (data.name !== undefined) {
    fields.push('name = ?');
    values.push(data.name);
  }
  if (data.price !== undefined) {
    fields.push('price = ?');
    values.push(data.price);
  }
  if (data.description !== undefined) {
    fields.push('description = ?');
    values.push(data.description);
  }

  if (fields.length === 0) {
    return callback(new Error('Không có trường nào để cập nhật'));
  }

  const sql = `UPDATE products SET ${fields.join(', ')} WHERE id = ?`;
  values.push(id);

  db.query(sql, values, callback);
};

exports.delete = (id, callback) => {
  db.query('DELETE FROM products WHERE id=?', [id], callback);
};
