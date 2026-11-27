import React from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import DashBoard from "./pages/DashBoard";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Layout: Sidebar + Dashboard */}
      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-6 max-w-7xl">
          <DashBoard />
        </main>
      </div>
    </div>
  );
}

export default App;
