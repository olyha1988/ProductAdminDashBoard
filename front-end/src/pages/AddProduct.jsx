import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import ProductForm from "../components/ProductForm";
import { createProduct } from "../api/productApi";

const AddProduct = () => {
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      const res = await createProduct(formData);

      if (res.data.success) {
        toast.success("Product created successfully!");
        navigate("/products");
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Failed to create product"
      );
    }
  };

  return (
    <div className="p-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6 dark:text-white">
          Add Product
        </h1>

        <ProductForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
};

export default AddProduct;