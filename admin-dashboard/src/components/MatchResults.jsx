import React, { useState, useEffect } from 'react';
import './MatchResults.css';

const MatchResults = () => {
  const [matchResults, setMatchResults] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMatchResults = async () => {
      try {
        const response = await fetch('http://localhost:5000/fetch-match-results', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include', // Ensure cookies are sent if needed
        });
        const data = await response.json();
        console.log('Match results response:', data); // Debug response
        if (response.ok) {
          setMatchResults(data);
        } else {
          setError(data.error || 'Failed to load match results.');
        }
      } catch (err) {
        console.error('Error fetching match results:', err);
        setError('Failed to fetch match results: ' + err.message);
      }
    };

    fetchMatchResults();
  }, []);

  return (
    <div className="match-results-container p-4">
      <h2 className="text-xl font-semibold mb-4">Match Results</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      {matchResults.length > 0 ? (
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="border px-4 py-2">Student Name</th>
              <th className="border px-4 py-2">Partner Name</th>
              <th className="border px-4 py-2">Room Number</th>
              <th className="border px-4 py-2">Match Score</th>
            </tr>
          </thead>
          <tbody>
            {matchResults.map((result) => (
              <tr key={result.id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{result.student_name}</td>
                <td className="border px-4 py-2">{result.partner_name}</td>
                <td className="border px-4 py-2">{result.room_number}</td>
                <td className="border px-4 py-2">{result.match_score}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-500">No match results found.</p>
      )}
    </div>
  );
};

export default MatchResults;