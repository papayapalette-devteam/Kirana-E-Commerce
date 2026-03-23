// routes/popularProductRoutes.js
const express = require("express");
const router = express.Router();
const {
  addPopularProduct,
  getPopularProducts,
  updatePopularProduct,
  deletePopularProduct,
} = require("../Controller/PopularProducts/popular_products");

// ✅ CRUD routes
router.post("/add-popular-product", addPopularProduct);
router.get("/get-popular-product", getPopularProducts);
router.put("/update-popular-product/:id", updatePopularProduct);
router.delete("/delete-popular-product/:id", deletePopularProduct);

module.exports = router;