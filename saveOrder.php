<?php

include "db.php";

$userEmail = trim($_POST["userEmail"]);
$customerName = trim($_POST["customerName"]);
$address = trim($_POST["address"]);
$total = trim($_POST["total"]);

$phone = trim($_POST["phone"]);
$city = trim($_POST["city"]);
$state = trim($_POST["state"]);
$zip = trim($_POST["zip"]);
$orderType = trim($_POST["orderType"]);

$sql = "INSERT INTO Orders
(
UserEmail,
CustomerName,
Address,
Total,
Phone,
City,
State,
ZipCode,
OrderType
)

VALUES

(
'$userEmail',
'$customerName',
'$address',
'$total',
'$phone',
'$city',
'$state',
'$zip',
'$orderType'
)";

if($conn->query($sql) === TRUE){

    echo "success";

}
else{

    echo $conn->error;

}

$conn->close();

?>