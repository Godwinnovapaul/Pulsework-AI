import React, { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(120);

  // useEffect Hook demonstrating state logging
  useEffect(() => {
    console.log("Bookings count:", count);
  }, [count]);

  return (
    <div className="bg-white rounded-md shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-red-600 text-white font-bold text-sm px-4 py-2">
        Bookings Counter
      </div>
      <div className="p-4 space-y-4">
        <div className="text-2xl font-bold text-gray-800">
          Bookings : {count}
        </div>
        <div className="space-y-2">
          <button
            onClick={() => setCount((prev) => prev + 1)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-medium text-sm transition cursor-pointer"
          >
            Increment
          </button>
          <button
            onClick={() => setCount((prev) => (prev > 0 ? prev - 1 : 0))}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-md font-medium text-sm transition cursor-pointer"
          >
            Decrement
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;
