const Product =
  require("../models/Product");

exports.shopProducts =
  async (req, res) => {
    const products =
      await Product.find({
        status: "Active",
      });

    res.json({
      success: true,
      products,
    });
  };

exports.singleProduct =
  async (req, res) => {
    const product =
      await Product.findOne({
        slug: req.params.slug,
      });

    res.json({
      success: true,
      product,
    });
  };