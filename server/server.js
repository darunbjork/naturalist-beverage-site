// File: server/server.js

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
const cartRoutes = require('./routes/cartRoutes');

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// --- Security Middleware ---
// Helmet: Sets various HTTP headers to protect your app from common vulnerabilities
app.use(helmet()); 
// CORS: Enables cross-origin requests
app.use(cors()); 
// Morgan: HTTP request logger. 'dev' is a good starting format.
app.use(morgan('dev')); 
// Body parser: Parses incoming JSON requests
app.use(express.json()); 

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// --- Database Connection ---
mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// --- Basic Route ---
app.get('/', (req, res) => {
  res.send('Welcome to the Naturalist Beverage API!');
});

// Mount the router
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/cart', cartRoutes);

// --- Server Start ---
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});