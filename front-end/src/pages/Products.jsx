import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import toast from "react-hot-toast"

import ProductTable from "../components/ProductTable"
import Loader from "../components/Loader"

import {
  getProducts,
  deleteProduct,
} from "../api/productApi"

const Products = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      setLoading(true)

      const res = await getProducts()
 // Test loader
    await new Promise(resolve => setTimeout(resolve, 3000));
      console.log("API RESPONSE:", res)
      console.log("DATA:", res.data)

      // ✅ SAFE FIX (important)
      const data =
        res?.data?.products || res?.data || []

      setProducts(Array.isArray(data) ? data : [])

    } catch (error) {
      toast.error("Failed to load products")
      console.log("FETCH ERROR:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  // DELETE PRODUCT
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    )

    if (!confirmDelete) return

    try {
      await deleteProduct(id)

      toast.success("Product deleted successfully")

      fetchProducts()
    } catch (error) {
      toast.error("Delete failed")
      console.log("DELETE ERROR:", error)
    }
  }

  if (loading) {
    return <Loader />
  }

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Products
        </h1>

        <Link
          to="/products/add"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Product
        </Link>
      </div>

      {/* EMPTY STATE */}
      {products.length === 0 ? (
        <div className="bg-white p-10 rounded shadow text-center">
          <h2 className="text-xl font-semibold">
            No Products Found
          </h2>
          <p className="text-gray-500 mt-2">
            Click "Add Product" to create your first product.
          </p>
        </div>
      ) : (
        <ProductTable
          products={products}
          onDelete={handleDelete}
        />
      )}

    </div>
  )
}

export default Products