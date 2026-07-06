import { useNavigate } from "react-router-dom";

import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';

const Navbar = ( { setMobileOpen}) => {

    const { toggleTheme, darkMode } = useTheme();
    const { user, logout}  = useAuth();
      const navigate = useNavigate();
const imageUrl = user?.profileImage
  ? `${import.meta.env.VITE_API_URL}${user.profileImage}?t=${Date.now()}`
  : "https://placehold.co/100x100";
  
//link home
   const handleLogout = () => {
    logout();
    navigate("/");
  };


    return( <header className="sticky z-30 top-0 h-16 px-4 md:px-6 flex items-center justify-between border-b bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm   "> 


            {/* Left Section */}
             <div className="flex items-center gap-3">


                <button type="button" onClick={()=>{ setMobileOpen(true)}} className=" lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition  ">

                   <MenuIcon />

                </button>
                <h1 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white"> Dashboard</h1>


             </div>

               {/* Right Section */}

               <div className="flex items-center gap-3">

                <button onClick={toggleTheme} className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition">

                    { darkMode ?  <LightModeIcon /> : <DarkModeIcon />  }          


                </button>

                <div className="flex items-center gap-3">
                    <img  src={imageUrl} alt={user?.name} className="h-10 w-10 rounded-full object-cover border-2 border-indigo-500"/>
                    <div className="hidden sm:flex flex-col text-right">
                        <span className="text-sm font-medium text-slate-900 dark:text-white">{ user?.name || "User"}</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400"> Adminstrator</span>
                    </div>
                </div>

                <button type="button" onClick={handleLogout} className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg bg-red-500 hover:bg-red-700 text-white transition">
                    <LogoutIcon />
                    <span>Logout</span>
                    
                </button>


               </div>


        
        
        
        
         </header>)
}

export default Navbar;