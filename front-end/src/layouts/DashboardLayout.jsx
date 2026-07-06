
import { useState } from "react";
import { Outlet } from "react-router-dom"

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";



const DashboardLayout = () => {

    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false)



    return (<div className="min-h-screen flex bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white">

        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

        <div className="flex-1 flex flex-col min-w-0">
            <Navbar setMobileOpen={setMobileOpen} />

            <main className="flex-1 p-4 md:p-6 overflow-x-hidden">


                <Outlet />

            </main>

        </div>




    </div>)


}

export default DashboardLayout;