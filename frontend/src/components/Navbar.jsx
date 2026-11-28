import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-slate-100 text-slate-800 border-b border-slate-200 px-6 py-3.5 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold tracking-tight text-slate-900 hover:text-black transition">
        Student Management System
      </Link>

      <div className="flex items-center gap-6 font-medium text-sm">
        <Link to="/" className="text-slate-600 hover:text-black transition">
          Dashboard
        </Link>
        <Link to="/student" className="text-slate-600 hover:text-black transition">
          Students
        </Link>
        <Link to="/about" className="text-slate-600 hover:text-black transition">
          About
        </Link>
        <Link to="/setting" className="text-slate-600 hover:text-black transition">
          Settings
        </Link>
        <Link to="/login" className="text-slate-700 hover:text-black uppercase font-semibold tracking-wide transition">
          LOGIN
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
