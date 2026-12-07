<?php

include "db.php";

$email = $_POST["email"];
$password = $_POST["password"];

$sql = "SELECT *
        FROM Users
        WHERE Email='$email'
        AND Password='$password'";

$result = $conn->query($sql);

if($result->num_rows > 0){

    $user = $result->fetch_assoc();

    echo json_encode([
        "success" => true,
        "username" => $user["Username"],
        "email" => $user["Email"]
    ]);

}
else{

    echo json_encode([
        "success" => false
    ]);

}

$conn->close();

?>