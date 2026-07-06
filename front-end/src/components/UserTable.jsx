import { useNavigate } from "react-router-dom";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const UserTable = ( { users, onEdit, onDelete}) => {
  const navigate = useNavigate();


  const API_URL = import.meta.env.VITE_API_URL; // http://localhost:8000

    const getImageUrl =  (path) => {

        if(!path){

            return "https://placehold.net/avatar-3.svg"
        }

        return `${API_URL}${path}`

    }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[750px]">

        {/* HEADER */}
        <thead>
          <tr className="bg-slate-50 dark:bg-slate-800/50">
            <th className="p-4 text-left text-sm font-semibold">Name</th>
            <th className="p-4 text-left text-sm font-semibold">Email</th>
            <th className="p-4 text-left text-sm font-semibold">Status</th>
            <th className="p-4 text-left text-sm font-semibold">Joined</th>
            <th className="p-4 text-left text-sm font-semibold">Actions</th>
          </tr>
        </thead>

        {/* BODY */}
        <tbody>
          {users && users.length > 0 ? (
            users.map((user) => (
              <tr
                key={user._id || user.id}   // ✅ FIXED KEY (VERY IMPORTANT)
                className="border-t border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
              >

                {/* NAME */}
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={getImageUrl(user.profileImage)}
                      alt={user.name}
                      className="h-10 w-10 rounded-full object-cover border"
                    />
                    <span className="font-medium">{user.name}</span>
                  </div>
                </td>

                {/* EMAIL */}
                <td className="p-4 text-slate-600 dark:text-slate-300">
                  {user.email}
                </td>

                {/* STATUS */}
                <td className="p-4">
                  <span
                    className={`px-3 py-1 text-xs rounded-full font-medium ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                        : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>

                {/* JOINED */}
                <td className="p-4">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>

                {/* ACTIONS */}
                <td className="p-4">
                  <div className="flex items-center gap-2">

                    <button
                      onClick={() =>
                        navigate(`/users/profile/${user._id}`)
                      }
                      className="p-2 rounded-lg text-green-600 hover:bg-green-100"
                    >
                      <VisibilityIcon />
                    </button>

                    <button
                      onClick={() =>
                        navigate(`/users/edit/${user._id}`)
                      }
                      className="p-2 rounded-lg text-blue-600 hover:bg-blue-100"
                    >
                      <EditIcon />
                    </button>

                    <button
                      onClick={() => onDelete(user._id)}
                      className="p-2 rounded-lg text-red-600 hover:bg-red-100"
                    >
                      <DeleteIcon />
                    </button>

                  </div>
                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center p-6 text-slate-500">
                No users found
              </td>
            </tr>
          )}
        </tbody>

      </table>
    </div>
  );
};

export default UserTable;