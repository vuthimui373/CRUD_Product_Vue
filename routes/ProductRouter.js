const express = require('express');
const router = express.Router();

const ProductController = require('../controllers/ProductController');
const { validateProduct } = require('../validators/ProductValidator');

router.get('/', ProductController.getAll);
router.post('/', validateProduct, ProductController.create); 
router.put('/:id', validateProduct, ProductController.update); 
router.delete('/:id', ProductController.delete); 
