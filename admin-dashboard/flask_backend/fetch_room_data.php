<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");


$conn = new mysqli('localhost', 'root', '', 'roommate_ai', 3307);


if ($conn->connect_error) {
  die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

$sql = "SELECT room_number, type, floor, window_side, available FROM room_data";
$result = $conn->query($sql);

$data = [];

if ($result && $result->num_rows > 0) {
  while($row = $result->fetch_assoc()) {
    $data[] = $row;
  }
}

echo json_encode($data);
$conn->close();
?>
