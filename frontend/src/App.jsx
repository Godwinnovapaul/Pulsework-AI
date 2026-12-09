import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import DashBoard from "./pages/DashBoard";
import { Login } from "./pages/Login";
import About from "./components/About";
import Student from "./components/Students";
import Setting from "./components/Setting";
import Register from "./pages/Register"
import { Routes, Route } from "react-router-dom";
import Crash from "./pages/Crash";
import Chatbot from "./components/Chatbot";

const App = () => {
  return (
    <div className="min-h-screen bg-white text-black font-sans flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                localStorage.getItem("token") ? <DashBoard /> : <Login />
              }
            />
            <Route path="/student" element={<Student />} />
            <Route path="/about" element={<About />} />
            <Route path="/setting" element={<Setting />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/crash" element={<Crash />} />
            <Route path="/register" element={<Register/>}/>
            <Route
              path="/login"
              element={
                <div className="p-8">
                  <Login />
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;
