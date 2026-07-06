import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

const API_URL = "http://localhost:8000";

const SingleProduct = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const res = await API.get(`/shop/product/${slug}`);

        setProduct(res?.data?.product || null);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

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

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 px-5 py-2 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-white shadow hover:shadow-md transition"
        >
          ← Back
        </button>

        {/* PRODUCT CARD */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6">

          {/* IMAGE */}
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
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

          {/* DETAILS */}
          <div className="space-y-4">

            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {product?.name}
            </h1>

            <p className="text-slate-500 dark:text-slate-300">
              Category: {product?.category}
            </p>

            <p className="text-2xl font-bold text-indigo-600">
              ${product?.price}
            </p>

            <p className="text-slate-700 dark:text-slate-300">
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
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Description
              </h3>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {product?.description || "No description available"}
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default SingleProduct;