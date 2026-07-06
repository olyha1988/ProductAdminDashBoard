import { NavLink } from "react-router-dom";
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import InventoryIcon from '@mui/icons-material/Inventory';
import AddIcon from '@mui/icons-material/Add';
const Sidebar = ({ sidebarOpen, 
    setSidebarOpen, 
    mobileOpen, 
    setMobileOpen }) => {


    const menuItems = [

        {
            name: "Dashboard",
            icon: <DashboardIcon />,
            path: "/dashboard"
        },
        {
            name: "Users",
            icon: <PeopleIcon />,
            path: "/users"
        },
        {
            name: "Add User",
            icon: <PersonAddIcon />,
            path: "/users/add"
        },


        {
name:"Products",
icon: <InventoryIcon/>,
path:"/products"

        },

    {
name: "Add Product"  ,
icon:<AddIcon/>,
path:"/products/add"
    }
    ]


    return (<>

        {/* Mobile Overlay */}

        {mobileOpen && (<div onClick={() => setMobileOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40  lg:hidden "></div>)}


        {/* Sidebar */}

        <aside className={`fixed z-50 lg:relative top-0 left-0  h-screen lg:h-screen lg:sticky lg:top-0 flex flex-col bg-slate-900 text-white border-r border-slate-800 transition-all duration-300 ${sidebarOpen ? "w-64" : "w-20"} ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"} `}>

            {/* Logo/Branding */}

            <div className="flex items-center justify-between h-16 px-4 border-b border-slate-800 shrink-0 "> {sidebarOpen && (<div>

                <h2 className="text-lg font-bold text-white"> Admin Panel </h2>

                <p className="text-xs text-slate-400">Management System </p>


            </div>)}

                <button onClick={() => setSidebarOpen(!sidebarOpen)} className="hidden lg:flex items-center justify-center h-8 w-8 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition" >
                    {sidebarOpen ? (<ChevronLeftIcon />) : (<ChevronRightIcon />)}

                </button>


            </div>

            {/* Navigation Links  */}

            <nav className="flex-1 p-3 overflow-y-auto overflow-x-hidden">

                {menuItems.map((item) =>
                    <NavLink
                        key={item.path}
                        to={item.path}

                        onClick={() => setMobileOpen(false)}

                        className={({ isActive }) => `flex items-center gap-4 px-4 py-3 rounded-xl mb-2 transition-all duration-200 ${isActive ? `bg-indigo-600 text-white shadow-lg` : `text-slate-300 hover:bg-slate-800 hover:text-white`}`} >

                        <span className="felx items-center justify-center min-w-[24px]"> {item.icon} </span>

                        {sidebarOpen && (<span className="font-medium"> {item.name}</span>)}

                    </NavLink>)}

            </nav>

            {/* Footer */}

            {sidebarOpen && (<div className="p-4 border-t border-slate-800 shrink-0"> <p className="text-xs text-center text-slate-400">make by Olivier</p></div>)}

        </aside>
    </>)

}
export default Sidebar;