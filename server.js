const express = require('express');
const cors = require('cors');
const app = express();
const productRoutes = require('./routes/ProductRouter');

app.use(cors());              
app.use(express.json());         


app.use('/api/products', productRoutes);


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
