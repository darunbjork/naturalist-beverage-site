// File: server/models/Product.js

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  // Basic E-commerce Fields
  name: {
    type: String,
    required: [true, 'Product name is required.'],
    trim: true,
    unique: true
  },
  description: {
    type: String,
    required: [true, 'Product description is required.']
  },
  price: {
    type: Number,
    required: [true, 'Product price is required.'],
    min: [0, 'Price cannot be negative.']
  },
  stock: {
    type: Number,
    required: true,
    default: 0,
    min: 0
  },

  // Fields for 3D Animation & Assets
  model: {
    // This object will hold paths to our 3D assets
    // We'll use a `gltf` format for our models
    gltf: {
      type: String,
      required: [true, '3D model path is required.']
    },
    // We'll also support multiple levels of detail for performance
    lod: [{
      level: { type: Number, required: true },
      gltf: { type: String, required: true }
    }]
  },
  textures: {
    // Array of texture objects for PBR materials
    // PBR: Physically Based Rendering
    type: [
      {
        type: { type: String, required: true }, // e.g., 'albedo', 'normal', 'roughness'
        path: { type: String, required: true }
      }
    ],
    default: []
  },
  physicsProps: {
    // Parameters for our physics simulation (e.g., mass, friction)
    mass: { type: Number, default: 1 },
    friction: { type: Number, default: 0.5 }
  },

  // E-commerce metadata
  category: {
    type: String,
    enum: ['beverage', 'snack', 'merchandise'],
    required: [true, 'Product category is required.']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create a unique index on the 'name' field for faster lookups
productSchema.index({ name: 1 });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
