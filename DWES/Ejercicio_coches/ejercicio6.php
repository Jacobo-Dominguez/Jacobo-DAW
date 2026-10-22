<!-- Funcion que muestre que hay en el GET mediante el dump -->
<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

function dump($var){
    echo '<pre>'.print_r($var,1).'</pre>';
}

dump($_GET);

?>

