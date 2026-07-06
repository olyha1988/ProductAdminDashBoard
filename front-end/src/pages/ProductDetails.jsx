import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import EditIcon from "@mui/icons-material/Edit";
import { getProduct } from "../api/productApi";
import Loader from "../components/Loader";
const API_URL = "http://localhost:8000";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const res = await getProduct(id);
 // Test loader
    await new Promise(resolve => setTimeout(resolve, 3000));
        const data = res?.data?.product || res?.data || null;

        setProduct(data);
      } catch (error) {
        console.log("ERROR:", error);
        toast.error("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // LOADING
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-950">
        <p className="text-slate-600 dark:text-slate-300 animate-pulse">
          Loading product...
        </p>
      </div>
    );
  }

  // NOT FOUND
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-950">
        <p className="text-red-500 text-lg">
          Product not found
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 transition-colors duration-300">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">

          {/* RIGHT - BACK */}
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:opacity-80 transition"
          >
            ← Back
          </button>
          {/* TITLE */}
          <h1 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white text-center">
            Product Details
          </h1>

          {/* RIGHT - edit */}
          <button
            onClick={() => navigate(`/products/edit/${product._id}`)}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-md transition"
          >
            <EditIcon/> Edit Product
          </button>


        </div>

        {/* CONTENT CARD */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6">

          {/* IMAGE */}
          <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
            <img
              src={
                product?.images?.length > 0
                  ? `${API_URL}${product.images[0]}`
                  : "https://via.placeholder.com/500"
              }
              alt={product?.name}
              className="w-full h-80 object-cover"
            />
          </div>

          {/* INFO */}
          <div className="space-y-4">

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {product?.name}
            </h2>

            <p className="text-gray-500 dark:text-gray-300">
              Category: {product?.category}
            </p>

            <p className="text-2xl font-bold text-indigo-600">
              ${product?.price}
            </p>

            <p className="text-gray-700 dark:text-gray-300">
              Stock: {product?.stock}
            </p>

            {/* STATUS */}
            <span
              className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                product?.status === "Active"
                  ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                  : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
              }`}
            >
              {product?.status}
            </span>

            {/* DESCRIPTION */}
            <div className="pt-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Description
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {product?.description || "No description available"}
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Short Description
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {product?.shortDescription || "N/A"}
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;