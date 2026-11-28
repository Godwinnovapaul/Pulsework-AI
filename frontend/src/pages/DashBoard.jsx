import React, { useState, useEffect } from "react";
import StudentCard from "../components/StudentCard";
import Login from "./Login";

function DashBoard() {
  const [students, setStudents] = useState([]);
  const [count, setCount] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    course: "Computer Science",
  });

  useEffect(() => {
    document.title = `Student count ${count}`;
  }, [count]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (formData.name.trim()) {
      setStudents((prev) => [...prev, { ...formData }]);
      setCount((prev) => prev + 1);
      setFormData({ name: "", age: "", email: "", course: "Computer Science" });
    }
  };

  return (
    <div className="flex bg-white">
      {/* Center: Dashboard Content */}
      <div className="w-80 p-6 flex-shrink-0">
        <h1 className="text-base font-semibold text-black">DashBoard</h1>
        
        <div className="mt-1 mb-3">
          <p className="text-sm text-gray-800">Student count: {count}</p>
          {/* Inc / Dec buttons with mild colors */}
          <div className="flex gap-2 mt-2">
            <button
              type="button"
              onClick={() => setCount((c) => c + 1)}
              className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 px-3 py-1 text-xs rounded font-medium transition cursor-pointer"
            >
              Increase +
            </button>
            <button
              type="button"
              onClick={() => setCount((c) => (c > 0 ? c - 1 : 0))}
              className="bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 px-3 py-1 text-xs rounded font-medium transition cursor-pointer"
            >
              Decrease -
            </button>
          </div>
        </div>

        {/* Form with mild color boxes */}
        <form onSubmit={handleAddStudent} className="flex flex-col gap-2.5">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="enter the name"
            className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-sm outline-none placeholder-gray-400 text-black focus:border-slate-400 focus:bg-white transition"
          />
          <input
            type="text"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="enter the age"
            className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-sm outline-none placeholder-gray-400 text-black focus:border-slate-400 focus:bg-white transition"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="enter the email"
            className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-sm outline-none placeholder-gray-400 text-black focus:border-slate-400 focus:bg-white transition"
          />
          <div className="relative w-full">
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-sm outline-none text-black cursor-pointer appearance-none pr-8 focus:border-slate-400 focus:bg-white transition"
            >
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics">Electronics</option>
              <option value="Mechanical">Mechanical</option>
            </select>
            <span className="absolute right-3 top-2.5 pointer-events-none text-xs text-gray-500">▼</span>
          </div>

          {/* Add student button with mild color */}
          <button
            type="submit"
            className="bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 px-3.5 py-1.5 rounded text-sm font-medium transition cursor-pointer self-start mt-1"
          >
            Add student
          </button>
        </form>

        {/* Students Display with Name, Age, Email, Dept */}
        <div className="flex flex-wrap gap-4 mt-8">
          {students.map((s, idx) => (
            <StudentCard
              key={idx}
              name={s.name}
              age={s.age}
              email={s.email}
              department={s.course}
            />
          ))}
        </div>
      </div>

      {/* Right: Login Card moved further away */}
      <div className="border-l border-gray-200 p-8 ml-14 flex-shrink-0">
        <Login />
      </div>
    </div>
  );
}

export default DashBoard;
