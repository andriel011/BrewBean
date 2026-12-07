<?php

include "db.php";

$email = $_POST["email"];
$image = $_POST["image"];

$sql = "UPDATE Users
        SET ProfileImage='$image'
        WHERE Email='$email'";

if($conn->query($sql) === TRUE){

    echo "success";

}
else{

    echo "error";

}

$conn->close();

?>