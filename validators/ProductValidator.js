exports.validateProduct = (req, res, next) => {
  const { name, price, description } = req.body;

  if (!name || typeof name !== 'string') {
    return res.status(400).json({ error: 'Tên sản phẩm không hợp lệ' });
  }

  if (price === undefined || isNaN(price) || price < 0) {
    return res.status(400).json({ error: 'Giá sản phẩm không hợp lệ' });
  }

  if (description && typeof description !== 'string') {
    return res.status(400).json({ error: 'Mô tả không hợp lệ' });
  }

  next();
};
