import axios from "axios";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || "https://pulsework-ai-uign.onrender.com"}/api/students`,
  withCredentials: true,
});

// GET ALL STUDENTS
export const getStudents = async () => {
  const response = await api.get("/", {
    withCredentials: true,
  });
  return response.data;
};

// ADD STUDENT
export const addStudent = async (student) => {
  const response = await api.post("/", student, {
    withCredentials: true,
  });
  return response.data;
};

// REGISTER STUDENT
export const registerStudent = async (student) => {
  const response = await api.post("/register", student, {
    withCredentials: true,
  });
  return response.data;
};

// LOGIN STUDENT
export const loginStudent = async (data) => {
  const response = await api.post("/login", data, {
    withCredentials: true,
  });
  return response.data;
};

// GET PROFILE
export const getProfile = async () => {
  const response = await api.get("/profile", {
    withCredentials: true,
  });
  return response.data;
};

// UPDATE STUDENT
export const updateStudent = async (id, student) => {
  const response = await api.put(`/${id}`, student, {
    withCredentials: true,
  });
  return response.data;
};

// DELETE STUDENT
export const deleteStudent = async (id) => {
  const response = await api.delete(`/${id}`, {
    withCredentials: true,
  });
  return response.data;
};
