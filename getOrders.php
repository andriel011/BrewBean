<?php

include "db.php";

$email = trim($_GET["email"]);

$sql = "

SELECT *

FROM orders

WHERE UserEmail = ?

ORDER BY OrderDate DESC

";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
    "s",
    $email
);

$stmt->execute();

$result =
$stmt->get_result();

$orders = [];

while(
    $row =
    $result->fetch_assoc()
){

    $orders[] = $row;

}

echo json_encode(
    $orders
);

$stmt->close();

$conn->close();

?>