import React from 'react';

const StudentDetails = ({ name, email, score, department }) => (
  <div className="text-black text-sm space-y-1 mb-4">
    <p>Name: {name}</p>
    <p>Email: {email}</p>
    <p>Score: {score}</p>
    <p>Department: {department}</p>
  </div>
);

export default StudentDetails;
