import{useState} from "react"
import toast from "react-hot-toast"
import{Link,useNavigate} from "react-router-dom"
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

import{useTheme} from "../context/ThemeContext"
import{useAuth} from "../context/AuthContext"

 // Javascript 

const Register=()=>{
    
const navigate=useNavigate();

const{register}=useAuth();

const{darkMode,toggleTheme}=useTheme();

const[loading,setLoading]=useState(false);

const[error,setError]=useState("");

const[showPassword,setShowPassword]=useState(false);

const[showConfirmPassword,setShowConfirmPassword]=useState(false);

const[profileImage,setProfileImage]=useState(null);

const[preview,setPreview]=useState("");

const[fileName,setFileName]=useState("");


const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        })

    }

    const handleImageChange = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setProfileImage(file);
        setPreview(URL.createObjectURL(file));
        setFileName(file.name)
    }



    const handleSumit = async (e) => {

        e.preventDefault();
        setError("");
        if (form.password !== form.confirmPassword) {
            return setError("Passwords do not match");
        }

        try {

            setLoading(true);  // Enable the loading indicator 

            const formData = new FormData();
    
            formData.append("name", form.name );
            formData.append("email", form.email);
            formData.append("password", form.password)

            if(profileImage){

                formData.append("profileImage", profileImage )
            }

            await register(formData); 

            toast.success("Registration successful");

            navigate('/login')

        } catch (error) {

            const message = error.response?.data?.message || "Registration is failed";
            setError(message);
            toast.error(message)

        }finally{
            setLoading(false)
        }

    }



        // JSX - Javascript XML 
    return (
 <div className="min-h-screen flex items-center justify-center p-4 bg-slate-100 dark:bg-slate-950">

 <div className="w-full max-w-md rounded-2xl shadow-2xl border overflow-hidden bg-white border-slate-200 text-slate-900  dark:bg-slate-900 dark:border-slate-900 dark:text-white " >

<div className="p-8">
<div className="flex items-center justify-between mb-8">
<div>  <h1 className="text-3xl font-bold"> Create Account
</h1>
<p className="mt-1 text-sm text-slate-500 dark:text-slate-400"> Create your account to continue</p>
</div>
<button type="" onClick={toggleTheme} className="h-10 w-10 rounded-lg border flex items-center justify-center border-slate-100 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"> {darkMode ? "☀️" : "🌙"}</button>
</div>
{
error && (<div className="mb-6 roundedlg bg-red-500 px-4 py-3 text-sm text-white"> {error} </div>)
}
<form onSubmit={handleSumit} className="space-y-5">
<div>
<label className="block text-sm font-medium mb-2"> Profile Picture
</label>
<div className="flex items-center gap-4">
<img onClick={() => document.getElementById("fileInput").click()} src={preview || "https://placehold.net/avatar-3.svg"} alt="profile image" className="h-24 w-24  rounded-full object-cover border cursor-pointer hover:opacity-80 transition" />
<div className="flex flex-col gap-2">  <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleImageChange} /> <button type="button" onClick={() => document.getElementById("fileInput").click()} className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition ">Choose File</button>
{fileName && (<span className="text-xs text-gray-500"> {fileName}</span>)}
</div>
</div>
<label className="block text-sm font-medium mb-2"> Full Name</label>
<div className="relative " >
<div className="absolute left-3 top-0 bottom-0 flex items-center text-slate-400 dark:text-slate-500  "> <PersonIcon sx={{ fontSize: 20 }} /> </div>
<input className="w-full h-12 pl-11 pr-4  rounded-lg border bg-white dark:bg-slate-800 text-black dark:text-white border-slate-300 -700 dark:border-slate focus:outline-none focus:ring-2 foucs:ring-indigo-500 " type="text" name="name" value={form.name} onChange={handleChange} placeholder="Enter your fullname" />
</div>
<label className="block text-sm font-medium mb-2 mt-4">Email Address</label>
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
<label className="block text-sm font-medium mb-2 mt-4" > Confirm Password
</label>
<div className="relative">
<div className="absolute left-3 top-0 bottom-0 flex items-center text-slate-400 dark:text-slate-500" > <LockIcon sx={{ fontSize: 20 }} /> </div>
<input className="w-full h-12 pl-11 pr-4   rounded-lg border bg-white dark:bg-slate-800 text-black dark:text-white border-slate-300 -700 dark:border-slate focus:outline-none focus:ring-2 foucs:ring-indigo-500 " type={showConfirmPassword ? "text" : "password"} name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm Password
" />
<button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-0 bottom-0 flex items-center text-slate-400 hover:text-indio-500"> {showConfirmPassword ? (< VisibilityOffIcon sx={{ fontSize: 20 }} />) : (< VisibilityIcon sx={{ fontSize: 20 }} />)} </button>
</div>
 </div>
<button type="submit" disabled={loading} className="w-full h-12 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition disabled:opacity-70 disabled:cursor-not-allowed"> {loading ? "Creating Account..." : "Register"} </button>
</form>
<p className="mt-6 text-center text-slate-600 dark:text-slate-400">Already have an account? <Link to="/login" className="mt-2 text-indigo-500 hover:text-indigo-600 font-medium"> Login</Link></p>
</div>
</div>
</div>)
}

export default Register;