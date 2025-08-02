<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$servername = "localhost";
$username = "root";
$password = "";  // Default for XAMPP
$dbname = "roommate_ai";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

$type = $_GET['type'] ?? '';

if ($type === "match_results") {
    $sql = "SELECT 
                ua1.name AS user_name,
                ua2.name AS matched_with,
                mr.score,
                mr.room_number,
                mr.created_at
            FROM match_results mr
            JOIN user_accounts ua1 ON mr.user_id = ua1.id
            JOIN user_accounts ua2 ON mr.matched_with_id = ua2.id";
} else if ($type === "room_data") {
    $sql = "SELECT room_number, type, floor, window_side, available FROM room_data";
} else {
    echo json_encode(["error" => "Invalid type parameter"]);
    exit();
}

$result = $conn->query($sql);
$data = [];

if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
}

echo json_encode($data);
$conn->close();
?>
