<?php
$ervername = "localhost";
$username = "root";
$password = "";
$dbname = "users";

try {
    $conn = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "la connexion a été bien retablie";
} catch (PDOException $e) {
    echo "la connexion a echoué:" . $e->getMessage();
}
if (isset($_POST["evoyer"])) {
    $nom = $_POST["nom"];
    $nom = $_POST["prenom"];
    $nom = $_POST["age"];
}
?>
<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <style>
        body {
            display: flex;
            justify-items: center;
            align-items: center;
            flex-direction: column;


        }

        form {
            border: 1px;
            display: flex;
            flex-direction: column;
            gap: 5px;
            border-radius: 6px;
            border: 2px;
        }
    </style>
</head>

<body>
    <h1>envoyer les données du from vers mysql Database</h1>
    <form method="POST" action="">
        <label for="">nom:</label>
        <input type="text" name="nom">
        <label for="">prenom:</label>
        <input type="text" name="prenom">
        <label for="">email:</label>
        <input type="text" name="email">

        <input type="submit" value="envoyer" name="envoyer">

    </form>
</body>

</html>