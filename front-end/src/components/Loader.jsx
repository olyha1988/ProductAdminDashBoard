const Loader = ({ text = "Loading..." }) => {
  return (
    <div className="h-screen flex flex-col items-center justify-center text-slate-600 dark:text-slate-300">

      <div className="h-12 w-12 border-4 border-slate-300 dark:border-slate-700 border-t-indigo-600 rounded-full animate-spin"></div>

      <p className="mt-3 text-sm font-medium">
        {text}
      </p>

    </div>
  );
};

export default Loader;