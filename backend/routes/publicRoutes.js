const express =
  require("express");

const router =
  express.Router();

const {
  shopProducts,
  singleProduct,
} = require(
  "../controllers/publicController"
);

router.get(
  "/products",
  shopProducts
);

router.get(
  "/product/:slug",
  singleProduct
);

module.exports = router;