const StatsCard = ({title,value,icon,color}) => {

    return(
    
    <div className="w-full rounded-2xl p-4 sm:p-5 md:p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"> 
    
    <div className="flex items-center justify-between gap-4">  

        {/* content */}

        <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 truncate "> {title}</p>

            <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white truncate"> {value}</h2>


        </div>

        <div className={`flex items-center justify-center shrink-0 h-12 w-12 md:h-16 md:w-16 rounded-2xl p-4 text-white shadow-md ${color}`}>
            <div className="scale-90 sm:scale-100"> {icon}</div>
        </div>



        
        
        </div>
        
        
        
        </div>)
}

export default StatsCard;