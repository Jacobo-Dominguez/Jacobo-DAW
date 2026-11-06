<?php

declare(strict_types=1);
require_once __DIR__ . '/funciones.php';

$pdo = conectar();

// $_GET['id'] puede no existir o no ser un número: lo validamos
$id = filter_var($_GET['id'] ?? '', FILTER_VALIDATE_INT);

// Si no es un entero valido no se busca
$libro = $id === false ? false : obtenerLibro($pdo, $id); 
if($libro === false){
    http_response_code(404);
}

require __DIR__ . '/templates/ficha.tpl.php'; 