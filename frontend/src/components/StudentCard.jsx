import React from "react";

const StudentCard = ({ name, age, email, course, department = course, rollno }) => (
  <div className="flex flex-col p-3 rounded-md bg-slate-50 border border-slate-200 text-xs text-gray-800 space-y-1 min-w-[140px]">
    <span className="font-bold text-sm uppercase text-black">{name}</span>
    {age && <span>Age: {age}</span>}
    {rollno && <span>Roll No: {rollno}</span>}
    {email && <span>Email: {email}</span>}
    {department && <span>Dept: {department}</span>}
  </div>
);

export default StudentCard;
