// routes/category.routes.js
const express =require('express');
const {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
} =require( "../Controller/Category/category");

const router = express.Router();

router.post("/create-category", createCategory);
router.get("/get-category", getCategories);
router.put("/update-category/:id", updateCategory);
router.delete("/delete-category/:id", deleteCategory);

module.exports= router;