import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../api/axios";
import UserForm from "../components/UserForm";
import toast from "react-hot-toast";
import Loader from "../components/Loader";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL;

  const [pageLoading, setPageLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [userData, setUserData] = useState({
    name: "",
    email: "",
    status: "Active",
  });

  const [initialImage, setInitialImage] = useState("");

  const getImageUrl = (path) => {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    return `${API_URL}${path}`;
  };

  //  DEBUG: check mount + id(runs when components load or id change)
  useEffect(() => {
    console.log(" EditUser mounted");
    console.log("ID from URL:", id);
//for to check if ID exists
    if (!id) {
      console.log(" No ID found");
      setPageLoading(false);
      toast.error("Invalid user ID");
      return;//id no id->stop everything
    }

    const fetchUser = async () => {
      try {
        setPageLoading(true);

        
 await new Promise((resolve) =>
      setTimeout(resolve, 3000)
    );

        const res = await axios.get(`/users/${id}`);

        console.log("RAW RESPONSE:", res.data);

        const user = res?.data?.user || res?.data;

        if (!user) {
          console.log("No user in response");
          throw new Error("User not found");
        }

        setUserData({
          name: user.name || "",
          email: user.email || "",
          status: user.status || "Active",
        });

        setInitialImage(getImageUrl(user.profileImage));

        console.log("User loaded into state");
      } catch (error) {
        console.log("FETCH ERROR:", error.message);
        toast.error("Failed to load user");
      } finally {
        setPageLoading(false);
        
      }
    };

    fetchUser();
  }, [id]);

  const handleUpdate = async (data) => {
    try {
      setUpdating(true);

      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("status", data.status);

      if (data.profileImage) {
        formData.append("profileImage", data.profileImage);
      }

      await axios.put(`/users/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("User updated successfully");
      navigate("/users");
    } catch (error) {
      console.log(" UPDATE ERROR:", error);
      toast.error("Failed to update user");
    } finally {
      setUpdating(false);
    }
  };

  if (pageLoading) {
    return <Loader text="Loading user data..." />;
  }

  return (
    <div className="p-4 md:p-8">
      <h2 className="text-3xl font-bold mb-6">Edit User</h2>

      <UserForm
        initialValues={userData}
        initialImage={initialImage}
        onSubmit={handleUpdate}
        loading={updating}
        buttonText="Update User"
      />
    </div>
  );
};

export default EditUser;