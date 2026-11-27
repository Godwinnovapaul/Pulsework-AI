import React from "react";

function TaskCard({ title, price }) {
  return (
    <div className="bg-white p-4 rounded-md shadow-sm border border-gray-100">
      <h3 className="text-base font-bold text-gray-800">{title}</h3>
      <p className="text-sm font-semibold text-emerald-600 mt-2">{price}</p>
    </div>
  );
}

export default TaskCard;
