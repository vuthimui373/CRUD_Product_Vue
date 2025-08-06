const db = require('../db');


exports.getAll = (callback) => {
  db.query('SELECT * FROM products', callback);
};

exports.create = (name, price, description, callback) => {
  const sql = 'INSERT INTO products (name, price, description) VALUES (?, ?, ?)';
  const values = [name.trim(), price, description.trim()];

  db.query(sql, values, callback);
};


exports.update = (id, data, callback) => {
  db.query(
    'UPDATE products SET name=?, price=?, description=? WHERE id=?',
    [data.name, data.price, data.description, id],
    callback
  );
};

exports.delete = (id, callback) => {
  db.query('DELETE FROM products WHERE id=?', [id], callback);
};
