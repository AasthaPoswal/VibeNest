<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli('localhost', 'root', '', 'roommate_ai', 3307);

$conn = new mysqli($host, $username, $password, $database);
if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

$sql = "
SELECT 
    mr.id, 
    ua1.name AS user_name, 
    ua2.name AS matched_with_name,
    mr.score, 
    mr.room_number, 
    mr.created_at
FROM 
    match_results mr
JOIN 
    user_accounts ua1 ON mr.user_id = ua1.id
JOIN 
    user_accounts ua2 ON mr.matched_with_id = ua2.id
ORDER BY 
    mr.created_at DESC
";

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
