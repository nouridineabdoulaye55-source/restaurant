<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre = (int) $_POST["nombre"];

    if ($nombre >= 1 && $nombre <= 3) {
        echo "Bravo, vous avez saisi : $nombre";
    } else {
        echo "Erreur : le nombre doit être compris entre 1 et 3.<br>";
        echo "<a href='alg.php'>Réessayer</a>";
    }
}
