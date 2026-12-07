<?php

include "db.php";

$result = $conn->query("SELECT * FROM users");

echo "Usuarios encontrados: " . $result->num_rows;

?>