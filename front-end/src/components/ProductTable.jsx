import { Link } from "react-router-dom";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const API_URL = "http://localhost:8000";

const ProductTable = ({ products, onDelete }) => {
  if (!products || products.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow p-8 text-center text-gray-500 dark:text-gray-300">
        No products found.
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
            <tr>
              <th className="px-5 py-4 text-left font-semibold">Product</th>
              <th className="px-5 py-4 text-left font-semibold">Category</th>
              <th className="px-5 py-4 text-left font-semibold">Price</th>
              <th className="px-5 py-4 text-left font-semibold">Stock</th>
              <th className="px-5 py-4 text-left font-semibold">Status</th>
              <th className="px-5 py-4 text-center font-semibold">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {products.map((product) => (
              <tr
                key={product._id}
                className="hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                {/* Product */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3 min-w-[220px]">
                    <img
                      src={
                        product?.images?.length > 0
                          ? `${API_URL}${product.images[0]}`
                          : "https://via.placeholder.com/100"
                      }
                      alt={product?.name}
                      className="w-14 h-14 rounded-lg object-cover border border-slate-200 dark:border-slate-700"
                    />

                    <div>
                      <p className="font-semibold text-slate-800 dark:text-white">
                        {product?.name || "No name"}
                      </p>

                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        ID: {product?._id?.slice(-6)}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td className="px-5 py-4 text-slate-700 dark:text-slate-300">
                  {product?.category || "No category"}
                </td>

                {/* Price */}
                <td className="px-5 py-4 font-semibold text-indigo-600 dark:text-indigo-400">
                  ${Number(product?.price ?? 0).toLocaleString()}
                </td>

                {/* Stock */}
                <td className="px-5 py-4 text-slate-700 dark:text-slate-300">
                  {product?.stock ?? 0}
                </td>

                {/* Status */}
                <td className="px-5 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      product?.status === "Active"
                        ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                        : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
                    }`}
                  >
                    {product?.status || "Unknown"}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-5 py-4">
                  <div className="flex justify-center gap-2">
                    <Link
                      to={`/products/view/${product._id}`}
                      className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition"
                    >
                      <RemoveRedEyeIcon fontSize="small" />
                    </Link>

                    <Link
                      to={`/products/edit/${product._id}`}
                      className="p-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white transition"
                    >
                      <EditIcon fontSize="small" />
                    </Link>

                    <button
                      onClick={() => onDelete(product._id)}
                      className="p-2 rounded-lg bg-red-600 hover:bg-red-700 text-white transition"
                    >
                      <DeleteIcon fontSize="small" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTable;