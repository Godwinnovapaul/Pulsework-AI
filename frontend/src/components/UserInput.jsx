import React, { useState, useEffect } from "react";

const UserInput = () => {
  const [name, setName] = useState("");

  useEffect(() => {
    console.log("Name changed:", name);
  }, [name]);

  return (
    <div className="text-black space-y-2">
      <h3 className="text-xl font-bold">Student Name Input</h3>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        className="bg-transparent py-1 px-1 outline-none text-sm border-b border-gray-400 placeholder-gray-500 w-full max-w-sm"
      />
      <p className="text-base text-black">
        Welcome <span className="font-bold">{name || "Student"}</span>
      </p>
    </div>
  );
};

export default UserInput;
