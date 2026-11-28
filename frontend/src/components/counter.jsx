import React, { useState, useEffect } from "react";

const Counter = ({ count: propCount, setCount: propSetCount }) => {
  const [localCount, setLocalCount] = useState(1);

  const count = propCount !== undefined ? propCount : localCount;
  const setCount = propSetCount || setLocalCount;

  useEffect(() => {
    console.log("Count updated:", count);
  }, [count]);

  return (
    <div className="text-black space-y-2">
      <h3 className="text-xl font-bold">Counter App</h3>
      <p className="text-3xl font-bold">{count}</p>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="border border-gray-600 bg-transparent text-black px-4 py-1.5 text-sm hover:bg-gray-100 transition cursor-pointer"
        >
          Increase +
        </button>
        <button
          type="button"
          onClick={() => setCount((c) => c - 1)}
          className="border border-gray-600 bg-transparent text-black px-4 py-1.5 text-sm hover:bg-gray-100 transition cursor-pointer"
        >
          Decrease -
        </button>
      </div>
    </div>
  );
};

export default Counter;
