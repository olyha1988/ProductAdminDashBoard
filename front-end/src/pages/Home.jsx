import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import Shop from "./Shop";

const Home = () => {
  const navigate = useNavigate();
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 dark:bg-slate-900 transition-colors duration-300">

      {/* NAVBAR */}
      <div className="w-full flex items-center justify-between px-4 md:px-10 py-4 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">

        {/* LOGO */}
        <h1 className="text-xl md:text-2xl font-bold text-indigo-600 dark:text-indigo-400">
          Welcome all
        </h1>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">

          {/* LOGIN */}
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2 rounded-lg border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white transition font-medium"
          >
            Login
          </button>

          {/* REGISTER */}
          <button
            onClick={() => navigate("/register")}
            className="px-5 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 shadow-md transition font-medium"
          >
            Register
          </button>

          {/* DARK MODE */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
          </button>

        </div>
      </div>

      
      {/* SHOP SECTION */}
      <div className="px-4 md:px-10 pb-10">
        <Shop />
      </div>

    </div>
  );
};

export default Home;