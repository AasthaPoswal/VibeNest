import React, { useEffect, useState } from 'react';
import axios from 'axios';

const RecentUpdates = () => {
  const [updates, setUpdates] = useState([]);

  useEffect(() => {
    axios.get('http://localhost/roommate-matching/api/fetch_recent_updates.php')
      .then((res) => {
        console.log("Fetched updates:", res.data);
        // Ensure the response is an array
        if (Array.isArray(res.data)) {
          setUpdates(res.data);
        } else {
          console.error('Response is not an array:', res.data);
          setUpdates([]); // Fallback to empty array
        }
      })
      .catch((err) => {
        console.error('Error fetching updates:', err);
        setUpdates([]); // Fallback to empty array on error
      });
  }, []);

  return (
    <div className="p-4 bg-white rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">Recent Room Updates</h2>
      {updates.length === 0 ? (
        <p className="text-gray-600">No updates available.</p>
      ) : (
        <table className="min-w-full border border-gray-300 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Room No</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {updates.map((update, index) => (
              <tr key={index} className="text-center">
                <td className="p-2 border">{update.room_no}</td>
                <td className="p-2 border">{update.status}</td>
                <td className="p-2 border">{update.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default RecentUpdates;
