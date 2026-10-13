<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

try {
    $dbh = new PDO(
        'mysql:host=localhost;dbname=dwes;charset=utf8mb4',
        'dwes',
        'abc123.',
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );
    $serverVersion = $dbh->getAttribute(PDO::ATTR_SERVER_VERSION);

    echo '<br>';

    // TODO: EN index.php crear una lista de todas las familias de la tabla familia 
    // index.php?cod={cod_familia}
    $dbs = $dbh->query('SELECT * FROM familia ORDER BY nombre');
    if ($dbs) {
        $familias = $dbs->fetchAll();
        echo '<h1>Familias</h1>';
        echo '<ul>';
        foreach ($familias as $familia) {
            echo '<li>';
            echo '<a href="index.php?cod=' . $familia['cod'] . '">';
            echo $familia['nombre'];
            echo '</a>';
            echo '</li>';
        }
        echo '</ul>';
    }
    echo '<br>';
    var_dump($serverVersion);

    $dbh = null;
} catch (Exception $e) {
    echo 'Se lanzo una excepcion: ' . $e->getMessage();
}
