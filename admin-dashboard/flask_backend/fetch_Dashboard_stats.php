<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

// Connect to the database
$conn = new mysqli('localhost', 'root', '', 'roommate_ai', 3307);

// Check connection
if ($conn->connect_error) {
  echo json_encode(["error" => "Connection failed: " . $conn->connect_error]);
  exit;
}

// Initialize data array
$data = [
  "total_rooms" => 0,
  "available_rooms" => 0,
  "students_allotted" => 0
];

// Query to count total rooms
$totalRoomsQuery = "SELECT COUNT(*) AS total_rooms FROM room_data";
$result = $conn->query($totalRoomsQuery);
if ($result && $row = $result->fetch_assoc()) {
  $data["total_rooms"] = (int)$row["total_rooms"];
}

// Query to count available rooms
$availableRoomsQuery = "SELECT COUNT(*) AS available_rooms FROM room_data WHERE available = 1";
$result = $conn->query($availableRoomsQuery);
if ($result && $row = $result->fetch_assoc()) {
  $data["available_rooms"] = (int)$row["available_rooms"];
}

// Query to count students allotted
$studentsAllottedQuery = "SELECT COUNT(*) AS students_allotted FROM match_results";
$result = $conn->query($studentsAllottedQuery);
if ($result && $row = $result->fetch_assoc()) {
  $data["students_allotted"] = (int)$row["students_allotted"];
}

echo json_encode($data);
$conn->close();
?>
