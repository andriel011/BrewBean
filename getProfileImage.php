<?php

include "db.php";

$email = $_GET["email"];

$sql = "SELECT ProfileImage
        FROM Users
        WHERE Email='$email'";

$result = $conn->query($sql);

if($result->num_rows > 0){

    $row = $result->fetch_assoc();

    echo $row["ProfileImage"];

}

$conn->close();

?>