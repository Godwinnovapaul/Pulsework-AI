import React, { useState, useEffect } from "react";

function UserInput() {
  const [search, setSearch] = useState("");

  // useEffect Hook demonstrating side-effects on input change
  useEffect(() => {
    console.log("Search query:", search);
  }, [search]);

  return (
    <div className="bg-white rounded-md shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gray-200 text-gray-800 font-bold text-sm px-4 py-2">
        Search Vendor
      </div>
      <div className="p-4 space-y-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Enter Vendor Name"
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
        />

        <div className="text-sm text-gray-700 min-h-[2rem]">
          <span>Vendor: </span>
          {/* React JSX safely auto-escapes string content into literal text */}
          <span className="font-semibold text-gray-900">{search}</span>
        </div>
      </div>
    </div>
  );
}

export default UserInput;
