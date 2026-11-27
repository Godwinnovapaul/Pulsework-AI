import React from "react";

function Sidebar() {
  const menuItems = ["Dashboard", "Vendors", "Services", "Bookings", "Customers"];

  return (
    <aside className="w-52 min-h-[calc(100vh-52px)] bg-gray-100 p-4 border-r border-gray-200">
      <h2 className="text-sm font-bold text-gray-800 mb-4">Menu</h2>
      <ul className="space-y-3">
        {menuItems.map((item) => (
          <li key={item}>
            <span
              className={`text-sm block transition ${
                item === "Dashboard"
                  ? "font-bold text-gray-900"
                  : "text-gray-600 hover:text-gray-900 cursor-pointer"
              }`}
            >
              {item}
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
