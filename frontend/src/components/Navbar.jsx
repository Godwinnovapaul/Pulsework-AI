import React from "react";

function Navbar() {
  return (
    <nav className="bg-emerald-600 text-white px-6 py-3 flex items-center justify-between">
      <h1 className="text-xl font-bold">Event Vendor</h1>
      <div className="flex gap-6 text-sm font-medium">
        <a href="#home" className="hover:text-emerald-100">
          Home
        </a>
        <a href="#about" className="hover:text-emerald-100">
          About
        </a>
        <a href="#login" className="hover:text-emerald-100">
          Login
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
