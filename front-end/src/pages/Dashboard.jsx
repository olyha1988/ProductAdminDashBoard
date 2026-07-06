import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import PersonIcon from '@mui/icons-material/Person';
import PeopleIcon from '@mui/icons-material/People';
import PersonOffIcon from '@mui/icons-material/PersonOff';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import InventoryIcon from '@mui/icons-material/Inventory';
import CheckIcon from '@mui/icons-material/Check';
import WarningIcon from '@mui/icons-material/Warning';
import api from "../api/axios";
import UserTable from "../components/UserTable";
import StatsCard from "../components/StatsCard";

const Dashboard = () => {

    const [stats, setStats ] = useState(null);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect( () => {

        const fetchDashboard = async () => {

            try{
               
            
            const [statsRes, userRes ] = await Promise.all([

                api.get('/dashboard/stats'),
                api.get('/users')
              
            ]);

            setStats(statsRes.data.stats)
            setUsers(userRes.data.users)    

            }catch(error){

                console.log("Dasboard Error", error)

            }finally{
                setLoading(false)
            }
        }

        fetchDashboard()
    }, []);



    const handleEdit = (id) => {


    }

   const handleDelete = async (id) => {
  await api.delete(`/users/${id}`);

  setUsers(users.filter(user => user._id !== id));



    }


   if (loading) {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <p>Loading...</p>
    </div>
  );
}

    





    return( <div className="space-y-6 md:space-y-8  ">

        <div>

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white "> Dashboard</h1>
            <p className="mt-1 text-sm md:text-base text-slate-500 dark:text-slate-400">Overview of users and system statistics</p>



        </div>

        {/* Stats Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 ">
         <StatsCard  title={"Total Users"} value={stats?.totalUsers} icon={<PeopleIcon />} color={"bg-indigo-600"}/>
         <StatsCard  title={"Active Users"} value={stats?.activeUsers} icon={<PersonIcon />} color={"bg-green-600"}/>
         <StatsCard  title={"Inactive Users"} value={stats?.inactiveUsers} icon={<PersonOffIcon />} color={"bg-red-600"}/>
         <StatsCard  title={"New Users"} value={stats?.newUsers} icon={<PersonAddIcon />} color={"bg-orange-600"}/>
        </div>

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 md: gap-4">
    <StatsCard title={"Products"} value={stats?.products} icon={<InventoryIcon/>} color={"bg-indigo-600"} />
<StatsCard title={"Active Products"} value={stats?.activeProducts} icon={< CheckIcon/>} color={"bg-green-600"}/>
<StatsCard title={"Out of stock"} value={stats?.outOfStock} icon={<WarningIcon/>} color={"bg-red-600"}/>
</div>
        {/* Recents Users */}

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:bg-slate-900 dark:border-slate-800">


            <div className="px-4 md:px-6 py-4 border-b border-slate-200 dark:border-slate-800"> 

                <h2 className="text-lg md:text-xl font-semibold"> Recent Users </h2>





            </div>

            <div className="overflow-x-auto">

                <UserTable users={users} onEdit={handleEdit} onDelete={handleDelete}  />

            </div>

        </div>
         
         
         
         </div>)


}

export default Dashboard;