import React, { useEffect, useState } from "react";
import MatchResults from "./MatchResults";
import RoomData from "./RoomData";
import RecentUpdates from "./RecentUpdates";

const AdDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [stats, setStats] = useState({
    total_rooms: 0,
    available_rooms: 0,
    students_allotted: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/fetch-stats", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching dashboard stats:", err);
        setError("Failed to load dashboard stats.");
        setLoading(false);
      });
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5000/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      window.location.href = "/";
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <div className="text-xl font-bold text-blue-600">Admin Dashboard</div>
        <div className="space-x-6">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`hover:underline ${
              activeTab === "dashboard" ? "font-semibold text-blue-600" : ""
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab("roomData")}
            className={`hover:underline ${
              activeTab === "roomData" ? "font-semibold text-blue-600" : ""
            }`}
          >
            Room Data
          </button>
          <button
            onClick={() => setActiveTab("matchResults")}
            className={`hover:underline ${
              activeTab === "matchResults" ? "font-semibold text-blue-600" : ""
            }`}
          >
            Match Results
          </button>
          <button
            onClick={handleLogout}
            className="hover:underline text-red-500"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="p-6">
        {activeTab === "dashboard" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Welcome, Admin!</h2>

            {error && (
              <p className="text-red-500 text-center mb-4">{error}</p>
            )}

            <div className="grid grid-cols-3 gap-6 mb-10">
              <div className="bg-blue-100 border border-blue-200 p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">
                <p className="text-sm text-blue-700 mb-2 uppercase tracking-wide font-medium">Total Rooms</p>
                <p className="text-3xl font-extrabold text-blue-900">
                  {loading ? "..." : stats.total_rooms}
                </p>
              </div>

              <div className="bg-green-100 border border-green-200 p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">
                <p className="text-sm text-green-700 mb-2 uppercase tracking-wide font-medium">Available Rooms</p>
                <p className="text-3xl font-extrabold text-green-900">
                  {loading ? "..." : stats.available_rooms}
                </p>
              </div>

              <div className="bg-red-100 border border-red-200 p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">
                <p className="text-sm text-red-700 mb-2 uppercase tracking-wide font-medium">Students Allocated</p>
                <p className="text-3xl font-extrabold text-red-900">
                  {loading ? "..." : stats.students_allotted}
                </p>
              </div>
            </div>

            <section>
              <h2 className="text-2xl font-semibold mt-10 mb-4">
                Recent Room Updates
              </h2>
              <RecentUpdates />
            </section>
          </div>
        )}

        {activeTab === "roomData" && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">Room Data</h2>
            <RoomData />
          </div>
        )}

        {activeTab === "matchResults" && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">Match Results</h2>
            <MatchResults />
          </div>
        )}
      </div>
    </div>
  );
};

export default AdDashboard;