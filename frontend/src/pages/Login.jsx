import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { loginStudent } from "../services/StudentApi";
import socket from "../services/socket";

export function Login() {
  const navigate = useNavigate();
  const [email, SetEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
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
      window.dispatchEvent(new Event("auth-change"));
      socket.disconnect();
      socket.connect();
      alert(response.message);
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-blue-900 p-4">
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-indigo-500/25 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl animate-float-reverse" />

      <div className="relative z-10 w-full max-w-md rounded-2xl bg-white/95 backdrop-blur-xl border border-white/40 shadow-2xl p-7 animate-fade-up">
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-3">
            <span className="h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
            Smart Student Management
          </span>
          <h2 className="text-2xl font-bold text-slate-900">Welcome Back</h2>
          <p className="text-sm text-slate-500 mt-1">
            Sign in to access your academic dashboard
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 mb-6">
          <Link
            to="/login"
            className="text-center py-2 rounded-lg text-sm font-semibold bg-white text-indigo-700 shadow-sm transition-all active:scale-95"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="text-center py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 transition-all active:scale-95"
          >
            Register
          </Link>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => SetEmail(e.target.value)}
            required
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
          <Button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 touch-manipulation"
          >
            {loading ? "Signing in..." : "Login"}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default Login;
