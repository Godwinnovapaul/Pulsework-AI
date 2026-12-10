import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import socket from "../services/socket";

function DashBoard() {
  const [socketId, setSocketId] = useState(socket.id || "");

  useEffect(() => {
    const onConnect = () => setSocketId(socket.id);
    const onDisconnect = () => setSocketId("");
    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    if (!socket.connected && localStorage.getItem("token")) {
      socket.connect();
    }
    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, []);

  const cards = [
    {
      title: "Manage Students",
      desc: "Add, edit, and organize student records with role-based access.",
      to: "/student",
      badge: "CRUD",
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "AI Study Chatbot",
      desc: "Ask questions and get instant academic assistance.",
      to: "/chatbot",
      badge: "AI",
      color: "from-violet-500 to-purple-600",
    },
    {
      title: "Student Registration",
      desc: "Create new student or admin accounts securely with bcrypt.",
      to: "/register",
      badge: "AUTH",
      color: "from-emerald-500 to-teal-600",
    },
    {
      title: "Portal Login",
      desc: "Sign in with JWT cookie authentication & live Socket.IO.",
      to: "/login",
      badge: "JWT",
      color: "from-amber-500 to-orange-600",
    },
  ];

  return (
    <div className="p-6 md:p-8 bg-slate-50 min-h-full space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-6 md:p-8 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-indigo-100 font-semibold">
              Academic Control Center
            </p>
            <h1 className="text-2xl md:text-3xl font-bold mt-1">
              Student Management Dashboard
            </h1>
            <p className="text-sm text-indigo-100 mt-1">
              Real-time student records, RBAC authentication, and AI support.
            </p>
          </div>
          <div className="px-4 py-2 rounded-full bg-white/15 backdrop-blur-md text-xs font-medium flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                socketId ? "bg-emerald-300 animate-pulse" : "bg-amber-300"
              }`}
            />
            <span>
              {socketId ? `Socket: ${socketId}` : "Socket: Not connected"}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => (
          <Link
            key={card.to}
            to={card.to}
            className="group bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 active:scale-[0.98] transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <span
                className={`inline-block text-[11px] font-bold px-2.5 py-1 rounded-full text-white bg-gradient-to-r ${card.color}`}
              >
                {card.badge}
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-3 group-hover:text-indigo-600 transition-colors">
                {card.title}
              </h3>
              <p className="text-sm text-slate-600 mt-1.5">{card.desc}</p>
            </div>
            <span className="mt-4 text-xs font-semibold text-indigo-600 group-hover:translate-x-1 transition-transform inline-block">
              Open →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default DashBoard;
