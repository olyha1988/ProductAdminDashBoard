import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import API from "../api/axios";
import ProductCard from "../components/ProductCard";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const res = await API.get("/shop/products");

        console.log("SHOP PRODUCTS:", res.data);

        setProducts(res?.data?.products || []);
      } catch (error) {
        console.log(error);
        toast.error("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // LOADING UI
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-950">
        <div className="text-slate-600 dark:text-slate-300 text-lg animate-pulse">
          Loading products...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 transition-colors duration-300">

      {/* CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Shop
          </h1>

          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Discover amazing products
          </p>
        </div>

        {/* EMPTY STATE */}
        {products.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-xl shadow">
            <p className="text-slate-500 dark:text-slate-300 text-lg">
              No products available
            </p>
          </div>
        ) : (
          /* GRID */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Shop;