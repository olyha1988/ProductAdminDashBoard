import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import ProductForm from "../components/ProductForm";
import { getProduct, updateProduct } from "../api/productApi";
import Loader from "../components/Loader";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // GET PRODUCT BY ID
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProduct(id);
 // Test loader
    await new Promise(resolve => setTimeout(resolve, 3000));
        if (res.data.success) {
          setProduct(res.data.product);
        }
      } catch (error) {
        console.log(error);
        toast.error("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // UPDATE PRODUCT
  const handleSubmit = async (formData) => {
    try {
      const res = await updateProduct(id, formData);

      if (res.data.success) {
        toast.success("Product updated successfully!");
        navigate("/products");
      }
    } catch (error) {
      console.log(error);
      toast.error(
        error.response?.data?.message || "Failed to update product"
      );
    }
  };

  if (loading) {
  return <Loader />;
}

  if (!product) {
    return (
      <div className="p-6 text-red-500">
        Product not found
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6 dark:text-white">
          Edit Product
        </h1>

        <ProductForm
          onSubmit={handleSubmit}
          initialData={product}
        />
      </div>
    </div>
  );
};

export default EditProduct;