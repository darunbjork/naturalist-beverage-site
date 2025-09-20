// File: server/controllers/cartController.js

const asyncHandler = require('express-async-handler');
const redis = require('redis');

const redisClient = redis.createClient({ url: 'redis://redis:6379' });
redisClient.on('error', (err) => console.error('Redis Client Error', err));

// Connect to Redis when the app starts
(async () => {
  await redisClient.connect();
  console.log('Redis connected');
})();

// --- Add an item to the cart
exports.addItemToCart = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;
  const userId = req.user._id; // We'll get this from a future auth middleware

  const cartKey = `cart:${userId}`;
  let cart = await redisClient.get(cartKey);

  if (cart) {
    cart = JSON.parse(cart);
  } else {
    cart = { items: [] };
  }

  const existingItemIndex = cart.items.findIndex(item => item.productId === productId);

  if (existingItemIndex !== -1) {
    cart.items[existingItemIndex].quantity += quantity;
  } else {
    cart.items.push({ productId, quantity });
  }

  await redisClient.set(cartKey, JSON.stringify(cart));
  res.status(200).json({ message: 'Item added to cart', cart });
});

// --- Get the user's cart
exports.getCart = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const cart = await redisClient.get(`cart:${userId}`);

  if (cart) {
    res.status(200).json(JSON.parse(cart));
  } else {
    res.status(200).json({ items: [] });
  }
});
