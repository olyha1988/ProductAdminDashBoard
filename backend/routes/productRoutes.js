const express =
  require("express");

const router =
  express.Router();

const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require(
  "../controllers/productController"
);

const auth =
  require("../middleware/authMiddleware");

const upload =
  require("../middleware/upload");

router.get(
  "/",
  auth,
  getProducts
);

router.get(
  "/:id",
  auth,
  getProduct
);

router.post(
  "/",
  auth,
  upload.array("images", 10),
  createProduct
);

router.put(
  "/:id",
  auth,
  upload.array("images", 10),
  updateProduct
);

router.delete(
  "/:id",
  auth,
  deleteProduct
);

module.exports = router;