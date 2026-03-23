// controllers/popularProductController.js
const PopularProduct = require("../../Modals/PopularProducts/popular_products");
const Product = require("../../Modals/Product/product"); 
const popularProductSchema = require("../../Validations/popular_products");

// ✅ Add popular product
const addPopularProduct = async (req, res) => {
  try {
    const { error } = popularProductSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const exists = await PopularProduct.findOne({ product: req.body.product });
    if (exists) return res.status(400).json({ message: "Product already marked as popular" });

    const popularProduct = await PopularProduct.create(req.body);
    res.status(201).json({ message: "Popular product added", data: popularProduct });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get popular products (with pagination + search)
const getPopularProducts = async (req, res) => {
  try {
    let { page = 1, limit = 10, search = "" } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    let query = {};
    if (search) {
      const productIds = await Product.find({ name: { $regex: search, $options: "i" } }).distinct("_id");
      query.product = { $in: productIds };
    }

    const total = await PopularProduct.countDocuments(query);
const popularProducts = await PopularProduct.find(query)
  .populate({
    path: "product",       // populate the product
    populate: {
      path: "category",    // populate category inside product
    },
  })
  .sort({ createdAt: -1 })
  .skip((page - 1) * limit)
  .limit(limit);

    res.status(201).json({ data: popularProducts, total, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Update popular product
const updatePopularProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { error } = popularProductSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const updated = await PopularProduct.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Popular product not found" });

    res.status(201).json({ message: "Popular product updated", data: updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Delete popular product
const deletePopularProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await PopularProduct.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Popular product not found" });

    res.status(201).json({ message: "Popular product deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addPopularProduct,
  getPopularProducts,
  updatePopularProduct,
  deletePopularProduct,
};