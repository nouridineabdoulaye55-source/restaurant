<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre = (int) $_POST["nombre"];

    if ($nombre >= 10 && $nombre <= 20) {
        echo "Bravo, vous avez saisi : $nombre";
    } elseif ($nombre > 20) {
        echo "Plus petit ! <br><a href='BOU.php'>Réessayer</a>";
    } else {
        echo "Plus grand ! <br><a href='BOU.php'>Réessayer</a>";
    }
}
