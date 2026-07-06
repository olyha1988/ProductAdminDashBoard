const Product =
  require("../models/Product");

exports.getProducts =
  async (req, res) => {
    try {
      const products =
        await Product.find()
          .sort({
            createdAt: -1,
          });

      res.json({
        success: true,
        count: products.length,
        products,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
      });
    }
  };


  exports.getProduct =
  async (req, res) => {
    try {
      const product =
        await Product.findById(
          req.params.id
        );

      if (!product) {
        return res.status(404).json({
          success: false,
          message:
            "Product not found",
        });
      }

      res.json({
        success: true,
        product,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
      });
    }
  };


  exports.createProduct =
  async (req, res) => {
    try {
      const {
        name,
        category,
        price,
        stock,
        shortDescription,
        description,
        status,
      } = req.body;

      const images =
        req.files?.map(
          (file) =>
            `/uploads/${file.filename}`
        ) || [];

      const product =
        await Product.create({
          name,
          category,
          price,
          stock,
          shortDescription,
          description,
          status,
          images,
        });

      res.status(201).json({
        success: true,
        product,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
      });
    }
  };


  exports.updateProduct =
  async (req, res) => {
    try {
      const product =
        await Product.findById(
          req.params.id
        );

      if (!product) {
        return res.status(404).json({
          success: false,
        });
      }

      Object.assign(
        product,
        req.body
      );

      if (
        req.files &&
        req.files.length > 0
      ) {
        product.images =
          req.files.map(
            (file) =>
              `/uploads/${file.filename}`
          );
      }

      await product.save();

      res.json({
        success: true,
        product,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
      });
    }
  };


  exports.deleteProduct =
  async (req, res) => {
    try {
      const product =
        await Product.findById(
          req.params.id
        );

      if (!product) {
        return res.status(404).json({
          success: false,
        });
      }

      await product.deleteOne();

      res.json({
        success: true,
        message:
          "Product deleted",
      });
    } catch (err) {
      res.status(500).json({
        success: false,
      });
    }
  };