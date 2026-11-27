import React from "react";
import TaskCard from "../components/TaskCard";
import Counter from "../components/counter";
import UserInput from "../components/UserInput";

function DashBoard() {
  const vendorServices = [
    { id: 1, title: "Catering", price: "₹40,000" },
    { id: 2, title: "Photography", price: "₹25,000" },
    { id: 3, title: "Decoration", price: "₹20,000" },
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <h1 className="text-2xl font-bold text-gray-800">
        Event Vendor Dashboard
      </h1>

      {/* 4 Colored Stat Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#00c853] text-white p-3 rounded-md font-medium text-sm shadow-sm">
          Total Services : 50
        </div>
        <div className="bg-[#2979ff] text-white p-3 rounded-md font-medium text-sm shadow-sm">
          Vendors : 25
        </div>
        <div className="bg-[#ff6d00] text-white p-3 rounded-md font-medium text-sm shadow-sm">
          Bookings : 120
        </div>
        <div className="bg-[#a855f7] text-white p-3 rounded-md font-medium text-sm shadow-sm">
          Revenue : ₹75,000
        </div>
      </div>

      {/* 3 Service / Task Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {vendorServices.map((service) => (
          <TaskCard
            key={service.id}
            title={service.title}
            price={service.price}
          />
        ))}
      </div>

      {/* 2 Bottom Columns: Counter and Search */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Counter />
        <UserInput />
      </div>
    </div>
  );
}

export default DashBoard;
