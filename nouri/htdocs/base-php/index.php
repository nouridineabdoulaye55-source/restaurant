<?php
$name = 'Alice';
echo $name;
//les commentaires en php
// les notion essentielles en programmation generale
// les synthases ,
// les variables,
// les types de donnée(entière,flottant,chaîne de caractères,tableaux,booléen,etc),
// les stuctures conditionnelles repetitives
// les boucles,
// les fonctions ou les procedures,
// les tableaux
// les multiplication des chaînes de caractères,
// la gestion des erreures,
// la programmation orienté objet,:les classes ,les objets
// les bonnes pratique de codage:nommage variables,identation,commentaires
// la gestion des versions:git.
// logique algorithmiquestructures des données

// la programmation
# syntases
// exemple d'une variable
$variable = "valeur";
// exemple d'une variable
// declaration et  affectation d'une variable entier
$nombre = 10;
// afficher la variable
echo "<br>";
echo$nombre,
// declaration d'une constante
define("constante", 42);

const pie = 3.14;
echo "<br>";
echo pie;
$n;
$n=5;
$nom="alice";
echo "<br>";
echo "bonjour! <br/>";

$note = readline("entrer votre note : ");
if ($note>=10) { if ($note==10){
    echo "vous avez juste la moyenne <br/>";

} echo"bravo vous avez la moyenne <br/>";
}



$age = 8;
if ($age<= 12);{
    echo "salut gamin!,bienvenue sur mon site !<br/>";
    $autorisation_entrer = "oui";
}

if ($age <= 12) // SI l'âge est inférieur ou égal à 12
{
echo "Salut gamin ! Bienvenue sur mon site !<br />";
$autorisation_entrer = "Oui";
}
else // SINON
{
echo "Ceci est un site pour enfants, vous êtes trop vieux pour
pouvoir entrer. Au revoir !<br />";
$autorisation_entrer = "Non";
}
echo "Avez-vous l'autorisation d'entrer ? La réponse est :
$autorisation_entrer";

if ($autorisation_entrer == true)
{
echo "Bienvenue petit Zéro. :o";
}elseif ($autorisation_entrer == false)
{
echo "T'as pas le droit d'entrer !";
}

$chaine = 'COMMENT CA JE CRIE TROP FORT ??? <br/>';
$chaine = strtolower($chaine);
echo $chaine;

 // la fonction array permet de créer un array
$prenoms = array ('François', 'Michel', 'Nicole', 'Véronique',
'Benoît <br/>');

echo date ("d/m/y" );
$nom="koné";
$age="12";
$taille="1.7";
echo "je suis {$nom} j'ai {$age} je mesure {$taille} <br/> ";


?>
