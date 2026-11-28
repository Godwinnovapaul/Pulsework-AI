import React, { useState } from 'react';

const fields = [
  { name: 'name', type: 'text', placeholder: 'enter Name:' },
  { name: 'email', type: 'email', placeholder: 'enter Email:' },
  { name: 'score', type: 'number', placeholder: 'enter Score:' },
  { name: 'department', type: 'text', placeholder: 'enter Department:' },
];

const StudentForm = ({ addOn }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    score: '',
    department: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (addOn && (formData.name || formData.email || formData.score || formData.department)) {
      addOn(formData);
      setFormData({ name: '', email: '', score: '', department: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-sm">
      {fields.map((f) => (
        <input
          key={f.name}
          name={f.name}
          type={f.type}
          value={formData[f.name]}
          onChange={handleChange}
          placeholder={f.placeholder}
          className="w-full bg-transparent py-1 px-1 outline-none text-sm placeholder-gray-500 border-none"
        />
      ))}
      <button
        type="submit"
        className="border border-gray-600 bg-transparent text-black px-4 py-1.5 text-sm self-start mt-2 cursor-pointer hover:bg-gray-100 transition"
      >
        add student
      </button>
    </form>
  );
};

export default StudentForm;
