import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import api from "../api/axios";
import Loader from "../components/Loader";
import UserTable from "../components/UserTable";

const Users = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
 await new Promise((resolve) =>
      setTimeout(resolve, 3000)
    );

      const res = await api.get("/users");
      setUsers(res.data.users);

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Failed to load users"
      );
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      setLoading(true);

      await api.delete(`/users/${id}`);

      setUsers((prev) =>
        prev.filter((user) => user._id !== id)
      );

      toast.success("User deleted successfully");

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Delete failed"
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader text="Loading Users..." />;
  }

  return (
    <div className="w-full p-4 sm:p-6 bg-white dark:bg-slate-900 rounded-lg shadow">

      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">
            Users
          </h2>
          <p className="text-sm text-gray-500">
            Manage all registered users
          </p>
        </div>

        <button
          onClick={() => navigate("/users/add")}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          + Add User
        </button>
      </div>

      <div className="overflow-auto border rounded-lg">
        <UserTable
          users={users}
          onDelete={deleteUser}
        />
      </div>

    </div>
  );
};

export default Users;