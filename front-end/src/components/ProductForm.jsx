import { useState } from "react";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

const ProductForm = ({ onSubmit, initialData = {} }) => {
  const [form, setForm] = useState({
    name: initialData.name || "",
    category: initialData.category || "",
    price: initialData.price || "",
    stock: initialData.stock || "",
    shortDescription: initialData.shortDescription || "",
    description: initialData.description || "",
    status: initialData.status || "Active",
  });

  const [images, setImages] = useState([]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleFiles = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();

    Object.keys(form).forEach((key) => {
      if (key === "price" || key === "stock") {
        formData.append(key, Number(form[key]));
      } else {
        formData.append(key, form[key]);
      }
    });

    images.forEach((image) => {
      formData.append("images", image);
    });

    onSubmit(formData);
  };

  return (
    <div className="max-w-6xl mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-6 md:p-8">

      <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-8">
        Product Information
      </h2>

      <form onSubmit={handleSubmit} className="space-y-8">

        {/* ================= PRODUCT IMAGES ================= */}

        <div className="space-y-4">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

            <div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-white">
                Product Images
              </h3>
            </div>

            

            <input
              id="productImages"
              type="file"
              multiple
              accept="image/*"
              onChange={handleFiles}
              className="hidden"
            />

          </div>

          <div className=" w-65 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-4">

            {images.length > 0 ? (
              <>
                <p className="mb-4 text-sm font-medium text-slate-600 dark:text-slate-300">
                  {images.length} image{images.length > 1 ? "s" : ""} selected
                </p>

                <div className="flex flex-wrap gap-3">

                  {images.map((image, index) => (
                    <div
                      key={index}
                      className="w-24 h-24 rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700 shadow-sm"
                    >
                      <img
                        src={URL.createObjectURL(image)}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}



                </div>
              </>
            ) : (
              <div className="h-36 flex flex-col items-center justify-center text-slate-400 dark:text-slate-500">

                <CloudUploadIcon sx={{ fontSize: 50 }} />

                <p className="mt-2 font-medium">
                  No images selected
                </p>

                <p className="text-sm">
                  Click "Choose Images" to upload images
                </p>

              </div>
            )}

          </div>
<label
              htmlFor="productImages"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 text-white font-medium cursor-pointer transition"
            >
             
              Choose Images
            </label>
        </div>

        {/* ================= PRODUCT INFO ================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
              Product Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter product name"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
              Category
            </label>

            <input
              type="text"
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Enter category"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
              Price
            </label>

            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="0.00"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
              Stock
            </label>

            <input
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              placeholder="0"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

        </div>

        <div>
          <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
            Short Description
          </label>

          <textarea
            rows={3}
            name="shortDescription"
            value={form.shortDescription}
            onChange={handleChange}
            placeholder="Short description..."
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
            Description
          </label>

          <textarea
            rows={6}
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Full product description..."
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
            Status
          </label>

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="pt-4 ">
         <button
  type="submit"
  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-md border border-indigo-500 transition duration-200"
>
  Create Product
</button>
        </div>

      </form>
    </div>
  );
};

export default ProductForm;