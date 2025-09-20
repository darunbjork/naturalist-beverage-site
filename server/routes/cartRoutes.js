// File: server/routes/cartRoutes.js

const express = require('express');
const router = express.Router();
const { addItemToCart, getCart } = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getCart).post(protect, addItemToCart);

module.exports = router;
