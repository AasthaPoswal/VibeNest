import React, { useEffect, useState } from "react";

const RoomData = () => {
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    availability: "",
    type: "",
    window: "",
    floor: "",
  });

  useEffect(() => {
    fetch("http://localhost:5000/fetch-room-data", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Ensure cookies are sent if needed
    })
      .then((res) => res.json()) // Directly parse as JSON
      .then((data) => {
        console.log("Room data response:", data); // Debug response
        if (!Array.isArray(data)) {
          throw new Error("Invalid data format");
        }
        setRooms(data);
        setFilteredRooms(data);
      })
      .catch((err) => {
        console.error("Error fetching room data:", err);
        setError("Failed to load room data.");
      });
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);

    const filtered = rooms.filter((room) => {
      return (
        (newFilters.availability === "" ||
          String(room.available) === newFilters.availability) &&
        (newFilters.type === "" || room.type === newFilters.type) &&
        (newFilters.window === "" ||
          String(room.window_side) === newFilters.window) &&
        (newFilters.floor === "" ||
          String(room.floor) === newFilters.floor)
      );
    });

    setFilteredRooms(filtered);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Filter Rooms</h2>

      {/* Filter Controls */}
      <div className="flex flex-wrap gap-4 mb-6">
        <select
          name="availability"
          onChange={handleFilterChange}
          className="border px-3 py-1 rounded"
        >
          <option value="">All Availability</option>
          <option value="1">Available</option>
          <option value="0">Not Available</option>
        </select>

        <select
          name="type"
          onChange={handleFilterChange}
          className="border px-3 py-1 rounded"
        >
          <option value="">All Types</option>
          <option value="Twin">Twin</option>
          <option value="Single">Single</option>
        </select>

        <select
          name="window"
          onChange={handleFilterChange}
          className="border px-3 py-1 rounded"
        >
          <option value="">Window Side</option>
          <option value="1">Yes</option>
          <option value="0">No</option>
        </select>

        <select
          name="floor"
          onChange={handleFilterChange}
          className="border px-3 py-1 rounded"
        >
          <option value="">All Floors</option>
          <option value="0">0</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
        </select>
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {/* Data Table */}
      {filteredRooms.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300">
            <thead className="bg-gray-200">
              <tr>
                <th className="border px-4 py-2 text-left">Room Number</th>
                <th className="border px-4 py-2 text-left">Type</th>
                <th className="border px-4 py-2 text-left">Floor</th>
                <th className="border px-4 py-2 text-left">Window Side</th>
                <th className="border px-4 py-2 text-left">Available</th>
              </tr>
            </thead>
            <tbody>
              {filteredRooms.map((room, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="border px-4 py-2">{room.room_number}</td>
                  <td className="border px-4 py-2">{room.type}</td>
                  <td className="border px-4 py-2">{room.floor}</td>
                  <td className="border px-4 py-2">
                    {room.window_side === 1 ? "Yes" : "No"}
                  </td>
                  <td className="border px-4 py-2">
                    {room.available === 1 ? "Yes" : "No"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-500">No data found.</p>
      )}
    </div>
  );
};

export default RoomData;