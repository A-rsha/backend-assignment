const express = require('express');
const router=express.Router();
const productController=require('../controllers/productController')

router.post('/addProduct',productController.createProduct)
router.get('/getProduct',productController.getProduct)
router.put('/updateProduct/:id',productController.updateProductById)
router.delete('/deleteProduct/:id',productController.deleteProductById)
module.exports = router;