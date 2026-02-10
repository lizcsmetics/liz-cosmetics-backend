const express = require("express");
const router = express.Router();
const Service = require("../models/Service");

// GET all services
router.get("/", async (req, res) => {
  try {
    const services = await Service.find().limit(100);
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new service (Admin)
router.post("/", async (req, res) => {
  try {
    const service = new Service({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price
    });

    const savedService = await service.save();
    res.status(201).json(savedService);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
