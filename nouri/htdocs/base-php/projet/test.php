<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nom = htmlspecialchars($_POST["nom"]);
    $email = htmlspecialchars($_POST["email"]);
    $password = htmlspecialchars($_POST["password"]);

    echo "<h2>Bienvenue $nom !</h2>";
    echo "<p>Votre email est : $email</p>";
    echo "<p>Mot de passe reçu (non affiché pour sécurité).</p>";
} else {
    echo "Accès direct interdit. Veuillez passer par le formulaire.";
}
