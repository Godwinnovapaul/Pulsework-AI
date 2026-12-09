import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 z-30 bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-600 px-6 py-3.5 text-white shadow-lg flex items-center justify-between backdrop-blur-md">
      <Link to="/" className="flex items-center gap-3 group">
        <span className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#34d399]" />
        <h1 className="text-lg md:text-xl font-bold tracking-tight group-hover:tracking-normal transition-all duration-200">
          Smart Student Management
        </h1>
      </Link>
      <div className="flex items-center gap-3 text-sm font-medium">
        <Link
          to="/login"
          className="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 transition-all duration-200 backdrop-blur-sm"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="px-3.5 py-1.5 rounded-full bg-white text-indigo-700 font-semibold hover:bg-indigo-50 active:scale-95 transition-all duration-200 shadow-sm"
        >
          Register
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
