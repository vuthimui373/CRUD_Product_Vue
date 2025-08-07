const express = require('express');
const router = express.Router();

const ProductController = require('../controllers/ProductController');
const validateCreate = require('../validators/ProductValidator').validateCreate;
const validateUpdate = require('../validators/ProductValidator').validateUpdate;    
const validateDelete = require('../validators/ProductValidator').validateDelete;

router.get('/products', ProductController.getAll);
router.post('/products', validateCreate, ProductController.create); 
router.put('/products', validateUpdate, ProductController.update); 
router.delete('/products',validateDelete, ProductController.delete); 

module.exports = router;
