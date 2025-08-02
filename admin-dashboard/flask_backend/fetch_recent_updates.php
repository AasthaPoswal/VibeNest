<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli('localhost', 'root', '', 'roommate_ai', 3307);

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed"]);
    exit();
}

$sql = "SELECT room_number, room_type, capacity, status, last_updated 
        FROM rooms 
        ORDER BY last_updated DESC 
        LIMIT 10";

$result = $conn->query($sql);

$updates = [];

while ($row = $result->fetch_assoc()) {
    $updates[] = $row;
}

echo json_encode($updates);
$conn->close();
?>
