import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit";
import axios from "../api/axios";

const UserProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;

  const getImageUrl = (path) => {
    if (!path) return "https://placehold.co/100x100";
    return `${API_URL}${path}`;
  };

  useEffect(() => {
    if (!id) return;

    const fetchUser = async () => {
      try {
        setLoading(true);
await new Promise((r) => setTimeout(r, 3000));
        const res = await axios.get(`/users/${id}`);

        setUser(res.data.user);
      } catch (error) {
        console.log("ERROR:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center">
        <div className="h-12 w-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="mt-4 text-slate-500">Loading user profile...</p>
      </div>
    </div>
  );
}

  if (!user) {
    return (
      <div className="p-6 text-center text-red-500">
        User not found
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">

        <div>
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">
            User Profile
          </h2>

          <p className="text-slate-500 dark:text-slate-400">
            Detailed user information view
          </p>
        </div>

        <button
          onClick={() => navigate(`/users/edit/${user._id}`)}
          className="
            h-10 w-10
            sm:h-12 sm:w-12
            flex items-center justify-center
            rounded-full
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            shadow-md
            transition-all
            duration-200
            hover:scale-105
          "
        >
          <EditIcon className="text-lg sm:text-2xl" />
        </button>
      </div>

      {/* Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6">

        {/* Profile Section */}
        <div className="flex flex-col md:flex-row items-center gap-6">

          <img
            src={getImageUrl(user.profileImage)}
            alt="profile"
            onError={(e) => {
              e.target.src = "https://placehold.co/100x100";
            }}
            className="h-28 w-28 rounded-full object-cover border"
          />

          <div className="flex flex-col text-center md:text-left">

            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
              {user.name}
            </h2>

            <p className="text-slate-500 dark:text-slate-400">
              {user.email}
            </p>

            <span
              className={`mt-2 px-3 py-1 rounded-full text-sm w-fit ${
                user.status === "Active"
                  ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                  : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400"
              }`}
            >
              {user.status}
            </span>

          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200 dark:border-slate-700 my-6"></div>

        {/* Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="rounded-md shadow-lg bg-white dark:bg-slate-800 p-4">
            <p className="text-sm text-slate-500">User ID</p>
            <p className="font-semibold text-slate-800 dark:text-white break-all">
              {user._id}
            </p>
          </div>

          <div className="rounded-md shadow-lg bg-white dark:bg-slate-800 p-4">
            <p className="text-sm text-slate-500">Status</p>
            <p className="font-semibold text-slate-800 dark:text-white">
              {user.status}
            </p>
          </div>

          <div className="rounded-md shadow-lg bg-white dark:bg-slate-800 p-4">
            <p className="text-sm text-slate-500">Joined Date</p>
            <p className="font-semibold text-slate-800 dark:text-white">
              {user.createdAt
                ? new Date(user.createdAt).toLocaleDateString()
                : "N/A"}
            </p>
          </div>

          <div className="rounded-md shadow-lg bg-white dark:bg-slate-800 p-4">
            <p className="text-sm text-slate-500">Email Verified</p>
            <p className="font-semibold text-slate-800 dark:text-white">
              {user.isVerified ? "Yes" : "No"}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default UserProfile;