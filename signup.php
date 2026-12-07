<?php

include "db.php";

$username = $_POST["username"];
$email = $_POST["email"];
$password = $_POST["password"];

$sql = "INSERT INTO Users
(Username, Email, Password)

VALUES
('$username', '$email', '$password')";

if($conn->query($sql) === TRUE){

    echo "success";

}
else{

    echo "error";

}

$conn->close();

?>