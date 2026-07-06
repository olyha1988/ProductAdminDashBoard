import { useState, useEffect } from "react";

import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const UserForm = ({
  initialValues,
  onSubmit,
  loading,
  buttonText,
  initialImage = "",
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    status: "Active",
    password: "",
  });

  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState(initialImage);
  const [fileName, setFileName] = useState("");

  //  SAFE SYNC FROM PARENT
  useEffect(() => {
    if (!initialValues) return;

    setForm({
      name: initialValues.name || "",
      email: initialValues.email || "",
      status: initialValues.status || "Active",
      password: "",
    });

    setPreview(initialImage);
  }, [initialValues, initialImage]);

  // INPUT CHANGE
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // IMAGE CHANGE
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setProfileImage(file);
    setPreview(URL.createObjectURL(file));
    setFileName(file.name);
  };

  // SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();


  

 
    if (form.name.trim().length < 3) {
      return alert("Name must be at least 3 characters");
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(form.email)) {
      return alert("Please enter a valid email");
    }

    if (buttonText === "Create User" && form.password.trim().length < 6) {
      return alert("Password must be at least 6 characters");
    }

    onSubmit({
      ...form,
      profileImage,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* PROFILE IMAGE */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Profile Picture
        </label>

        <div className="flex items-center gap-4">

          <img
            src={preview || "https://placehold.co/100x100?text=User"}
            alt="profile"
            className="h-24 w-24 rounded-full object-cover border cursor-pointer"
            onClick={() =>
              document.getElementById("profileImage").click()
            }
          />

          <div className="flex flex-col gap-2">

            <input
              id="profileImage"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />

            <button
              type="button"
              onClick={() =>
                document.getElementById("profileImage").click()
              }
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white"
            >
              Choose File
            </button>

            {fileName && (
              <span className="text-xs text-slate-500">
                {fileName}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* NAME */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Full Name
        </label>

        <div className="relative">
          <PersonIcon className="absolute left-3 top-3 text-slate-400" />

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full h-12 pl-10 rounded-lg border"
            placeholder="Enter full name"
          />
        </div>
      </div>

      {/* EMAIL */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Email
        </label>

        <div className="relative">
          <EmailIcon className="absolute left-3 top-3 text-slate-400" />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full h-12 pl-10 rounded-lg border"
            placeholder="Enter email"
          />
        </div>
      </div>

      {/* PASSWORD */}
      {buttonText === "Create User" && (
        <div>
          <label className="block text-sm font-medium mb-2">
            Password
          </label>

          <div className="relative">
            <LockIcon className="absolute left-3 top-3 text-slate-400" />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full h-12 pl-10 pr-10 rounded-lg border"
              placeholder="Enter password"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3"
            >
              {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            </button>
          </div>
        </div>
      )}

      {/* STATUS */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Status
        </label>

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full h-12 rounded-lg border px-4"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* SUBMIT */}
      <button
        type="submit"
        disabled={loading}
        className={`w-full h-12 rounded-lg text-white font-semibold flex items-center justify-center gap-2 ${
          loading
            ? "bg-indigo-400 cursor-not-allowed"
            : "bg-indigo-600 hover:bg-indigo-700"
        }`}
      >
        {loading ? (
          <>
            <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Loading wait...
          </>
        ) : (
          buttonText
        )}
      </button>
    </form>
  );
};

export default UserForm;