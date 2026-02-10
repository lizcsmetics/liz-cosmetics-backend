const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// -----------------------------
// GET all products
// -----------------------------
router.get("/", async (req, res) => {
  try {
    // Fetch all products from MongoDB
    const products = await Product.find().limit(100); // Limit to 100 for performance
    res.json(products); // Send products as JSON to frontend
  } catch (err) {
    console.error("Error fetching products:", err.message);
    res.status(500).json({ message: "Server error fetching products" });
  }
});

// -----------------------------
// POST a new product (Admin)
// -----------------------------
router.post("/", async (req, res) => {
  try {
    const product = new Product({
      name: req.body.name,
      category: req.body.category,
      price: req.body.price,
      discount: req.body.discount || 0,
      available: req.body.available !== undefined ? req.body.available : true
    });

    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    console.error("Error adding product:", err.message);
    res.status(400).json({ message: "Server error adding product" });
  }
});

// -----------------------------
// Optional: GET single product by ID
// -----------------------------
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    console.error("Error fetching product:", err.message);
    res.status(500).json({ message: "Server error fetching product" });
  }
});

module.exports = router;
