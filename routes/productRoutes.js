const express = require('express');
const {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/productController');

const router = express.Router();

const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router
    .route('/')
    .get(getProducts)
    .post(protect, authorize('admin', 'vendor'), createProduct);

router
    .route('/:id')
    .get(getProduct)
    .put(protect, authorize('admin', 'vendor'), updateProduct)
    .delete(protect, authorize('admin', 'vendor'), deleteProduct);

module.exports = router;
