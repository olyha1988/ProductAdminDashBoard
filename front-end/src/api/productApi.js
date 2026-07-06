import API from "./axios";

// GET ALL PRODUCTS
export const getProducts = () => API.get("/products");

// GET SINGLE PRODUCT
export const getProduct = (id) => API.get(`/products/${id}`);

// CREATE PRODUCT
export const createProduct = (formData) =>
  API.post("/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// UPDATE PRODUCT
export const updateProduct = (id, formData) =>
  API.put(`/products/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// DELETE PRODUCT
export const deleteProduct = (id) => API.delete(`/products/${id}`);

// PUBLIC SHOP
export const getShopProducts = () => API.get("/shop/products");

export const getShopProduct = (slug) =>
  API.get(`/shop/product/${slug}`);