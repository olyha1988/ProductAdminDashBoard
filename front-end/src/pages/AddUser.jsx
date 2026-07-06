import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import axios from "../api/axios";
import UserForm from "../components/UserForm";

const AddUser = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const initialValues = {
    name: "",
    email: "",
    password: "",
    status: "Active",
  };

 const handleSubmit = async (data) => {
  setLoading(true);

  try {
    await new Promise((resolve) =>
      setTimeout(resolve, 3000)
    );

    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("status", data.status);

    if (data.profileImage) {
      formData.append("profileImage", data.profileImage);
    }

    await axios.post("/users", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    toast.success("User Created Successfully");
    navigate("/users");

  } catch (error) {
    toast.error(
      error.response?.data?.message ||
      "Failed to create user"
    );
  } finally {
    setLoading(false);
  }
};
if (loading) {
    return <Loader text="Loading user data..." />;
  }

  return (
    <div className="w-full p-4 md:p-6">
      <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6">

        <h1 className="text-3xl font-bold mb-2">Add User</h1>
        <p className="text-gray-500 mb-6">Create a new user account</p>

        <UserForm
          initialValues={initialValues}
          onSubmit={handleSubmit}
          loading={loading}
          buttonText="Create User"
        />
      </div>
    </div>
  );
};

export default AddUser;