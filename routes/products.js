const router = require("express").Router();
const Product = require("../models/Product");

// POST /products — Add product
router.post("/", async (req, res) => {
  const { name, price, stock } = req.body;

  if (!name || price == null || stock == null)
    return res.status(400).json({ error: "Missing required fields" });

  if (price < 0)
    return res.status(400).json({ error: "Price cannot be negative" });

  try {
    const product = await Product.create({ name, price, stock });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /products — List products
router.get("/", async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PATCH /products/:id — Update stock
router.patch("/:id", async (req, res) => {
  const { stock } = req.body;

  if (stock == null)
    return res.status(400).json({ error: "Stock field is required" });

  if (stock < 0)
    return res.status(400).json({ error: "Stock cannot be negative" });

  try {
    const product = await Product.findByPk(req.params.id);

    if (!product)
      return res.status(404).json({ error: "Product not found" });

    product.stock = stock;
    await product.save();

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
