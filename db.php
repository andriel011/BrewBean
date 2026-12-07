<?php

$conn = new mysqli(
    "localhost",
    "root",
    "2942",
    "brewbean"
);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

?>