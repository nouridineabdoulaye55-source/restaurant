<?php
if ($_SERVER["REQUEST_METHOD"] === ["post"]); {
    $nom = htmlspecialchars($_POST = "nom");
    $email = htmlspecialchars($_POST = "email");
    $message = htmlspecialchars($_POST = "message");
    echo "<h2>Données reçues :</h2>";
    echo "Nom : $nom <br>";
    echo "Email : $email <br>";
    echo "Message : $message <br>";
}
