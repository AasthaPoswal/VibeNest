import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#4ade80", "#60a5fa", "#facc15"];

const RoomChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/fetch-room-data", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    })
      .then((res) => res.json())
      .then((rooms) => {
        console.log("Room chart data:", rooms);
        // Aggregate room types
        const typeCounts = rooms.reduce((acc, room) => {
          acc[room.type] = (acc[room.type] || 0) + 1;
          return acc;
        }, {});
        // Convert to array format for Recharts
        const chartData = Object.keys(typeCounts).map((type) => ({
          type,
          count: typeCounts[type],
        }));
        setData(chartData);
      })
      .catch((err) => {
        console.error("Error fetching room data for chart:", err);
      });
  }, []);

  return (
    <div className="bg-white mt-6 p-4 rounded-xl shadow">
      <h2 className="text-lg font-semibold mb-2">Room Type Distribution</h2>
      {data.length > 0 ? (
        <PieChart width={300} height={250}>
          <Pie
            data={data}
            dataKey="count"
            nameKey="type"
            cx="50%"
            cy="50%"
            outerRadius={80}
            label
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      ) : (
        <p className="text-gray-500">No room data available.</p>
      )}
    </div>
  );
};

export default RoomChart;