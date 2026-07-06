import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

import { useAuth } from "../context/AuthContext"
import { useTheme } from "../context/ThemeContext"

const Login = () => {

    const navigate = useNavigate();

    const { login } = useAuth();

    const { darkMode, toggleTheme } = useTheme();

    const [showPassword, setShowPassword] = useState(false); // To track & update the password show/hide functionality

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [form, setForm] = useState({
        email: "",
        password: ""
    })

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        try {

            setLoading(true);

            await login(form.email, form.password);

            toast.success("Login sucessful")

            navigate("/dashboard");
            
        } catch (error) {

            const errmessage = error.response?.data?.message || "Loging failed"



            setError(errmessage)
            toast.error(errmessage)

            console.log(errmessage)
        } finally {
            setLoading(false)
        }

    }



return (<div className="min-h-screen flex items-center justify-center p-4 bg-slate-100 dark:bg-slate-950">

<div className="w-full max-w-md rounded-2xl shadow-2xl border overflow-hidden bg-white border-slate-200 text-slate-900  dark:bg-slate-900 dark:border-slate-900 dark:text-white ">
 <div className="p-8">
{/* Header */}
<div className="flex items-center justify-between mb-8">
<div>  <h1 className="text-3xl font-bold"> Welcome Back</h1>
<p className="mt-1 text-sm text-slate-500 dark:text-slate-400"> Sign in to your account</p>
</div>
<button type="" onClick={toggleTheme} className="h-10 w-10 rounded-lg border flex items-center justify-center border-slate-100 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"> {darkMode ? "☀️" : "🌙"}</button>
</div>
{
error && (<div className="mb-6 roundedlg bg-red-500 px-4 py-3 text-sm text-white"> {error} </div>)
}
<form onSubmit={handleSubmit} className="space-y-5">
<div>
<label className="block text-sm font-medium mb-2">Email Address</label>
<div className="relative " >
<div className="absolute left-3 top-0 bottom-0 flex items-center text-slate-400 dark:text-slate-500  "> <EmailIcon sx={{ fontSize: 20 }} /> </div>
<input className="w-full h-12 pl-11 pr-4  rounded-lg border bg-white dark:bg-slate-800 text-black dark:text-white border-slate-300 -700 dark:border-slate focus:outline-none focus:ring-2 foucs:ring-indigo-500 " type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter your email" />
</div>
<label className="block text-sm font-medium mb-2 mt-4" > Password</label>
<div className="relative">
<div className="absolute left-3 top-0 bottom-0 flex items-center text-slate-400 dark:text-slate-500" > <LockIcon sx={{ fontSize: 20 }} /> </div>
<input className="w-full h-12 pl-11 pr-4   rounded-lg border bg-white dark:bg-slate-800 text-black dark:text-white border-slate-300 -700 dark:border-slate focus:outline-none focus:ring-2 foucs:ring-indigo-500 " type={showPassword ? "text" : "password"} name="password" value={form.password} onChange={handleChange} placeholder="Enter your password" />
<button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-0 bottom-0 flex items-center text-slate-400 hover:text-indio-500"> {showPassword ? (< VisibilityOffIcon sx={{ fontSize: 20 }} />) : (< VisibilityIcon sx={{ fontSize: 20 }} />)} </button>
</div>
</div>
<button type="submit" disabled={loading} className="w-full h-12 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition disabled:opacity-70 disabled:cursor-not-allowed"> {loading ? "Signing In..." : "Login"} </button>
</form>
<p className="mt-6 text-center text-slate-600 dark:text-slate-400"> Don't have an account? <Link to="/register" className="mt-2 text-indigo-500 hover:text-indigo-600 font-medium"> Register</Link></p>
</div>
</div>
</div>)
}

export default Login;