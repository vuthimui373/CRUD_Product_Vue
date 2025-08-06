const express = require('express');
const mysql = require('mysql2');
require('dotenv').config();

const app = express(); 
const port = process.env.PORT 

const db = mysql.createConnection({
  host: 'localhost',
  port: 3306,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DB
});

db.connect((err) => {
  if (err) {
    console.error('Lỗi kết nối MySQL:', err);
    return;
  }
  console.log('Đã kết nối MySQL!');

});
app.listen(3000, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
module.exports = db;
                                           
app.use(express.json());