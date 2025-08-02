import React from "react";

const SummaryCards = ({ total, available, allocated }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
    <Card title="Total Rooms" value={total} color="bg-blue-100" />
    <Card title="Available" value={available} color="bg-green-100" />
    <Card title="Students Allocated" value={allocated} color="bg-yellow-100" />
  </div>
);

const Card = ({ title, value, color }) => (
  <div className={`rounded-xl p-4 shadow ${color}`}>
    <h3 className="text-sm text-gray-600">{title}</h3>
    <p className="text-xl font-bold">{value}</p>
  </div>
);

export default SummaryCards;
