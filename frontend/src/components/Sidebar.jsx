import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-48 bg-slate-50 border-r border-slate-200 p-5 flex flex-col min-h-screen flex-shrink-0">
      <h2 className="font-bold text-base mb-3 text-slate-900">Menu</h2>

      <Link
        to="/"
        className="text-sm font-semibold text-slate-800 hover:text-black mt-2 transition"
      >
        Dashboard
      </Link>
      <Link
        to="/student"
        className="mt-3 text-sm text-slate-600 hover:text-black transition"
      >
        Students
      </Link>
      <Link
        to="/about"
        className="mt-3 text-sm text-slate-600 hover:text-black transition"
      >
        About
      </Link>
      <Link
        to="/setting"
        className="mt-3 text-sm text-slate-600 hover:text-black transition"
      >
        Settings
      </Link>
      <Link
        to="/login"
        className="mt-3 text-sm text-slate-600 hover:text-black transition"
      >
        Login
      </Link>
      <Link
        to="/Crash"
        className="mt-3 text-sm text-slate-600 hover:text-black transition"
      >
        Crash Test
      </Link>
    </div>
  );
};

export default Sidebar;
