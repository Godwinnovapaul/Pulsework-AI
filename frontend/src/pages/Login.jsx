import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { loginStudent } from "../services/StudentApi";
import socket from "../services/socket";

export function Login() {
  const [email, SetEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await loginStudent({
        email: email,
        password: password,
      });
      if (response?.token) {
        localStorage.setItem("token", response.token);
      }
      if (response?.role) {
        localStorage.setItem("role", response.role);
      }
      socket.disconnect();
      socket.connect();
      alert(response.message);
      navigate("/");
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] p-4">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl shadow-sm p-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">
          Student Login
        </h2>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => SetEmail(e.target.value)}
            required
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Button type="submit" className="w-full mt-2">
            Login
          </Button>
        </form>
      </div>
    </div>
  );
}

export default Login;
