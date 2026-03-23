const express = require("express");
const router = express.Router();
const productController = require("../Controller/Product/product");

router.post("/create-product", productController.createProduct);
router.put("/update-product/:id", productController.updateProduct);
router.delete("/delete-product/:id", productController.deleteProduct);
router.get("/get-product", productController.getProducts);

module.exports = router;