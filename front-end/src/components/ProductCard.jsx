import { Link } from "react-router-dom";

const API_URL = "http://localhost:8000";

const ProductCard = ({ product }) => {
  const image =
    product.images && product.images.length > 0
      ? `${API_URL}${product.images[0]}`
      : "https://via.placeholder.com/300x250?text=No+Image";

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
      {/* Product Image */}
      <img
        src={image}
        alt={product.name}
        className="w-full h-56 object-cover"
      />

      {/* Product Details */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
          {product.name}
        </h2>

        <p className="text-gray-500 dark:text-gray-400 mt-1">
          {product.category}
        </p>

        <p className="text-xl font-bold text-blue-600 mt-3">
          ${Number(product.price).toLocaleString()}
        </p>

        <Link
          to={`/product/${product.slug}`}
          className="block mt-4 text-center bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
        >
          View Product
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;