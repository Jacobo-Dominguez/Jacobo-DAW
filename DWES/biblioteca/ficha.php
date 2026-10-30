<?php
declare(strict_types=1);

require_once __DIR__ . '/funciones.php';

$pdo = conectar();

// $_GET['id'] llega como texto: lo validamos como entero
$id = filter_var($_GET['id'] ?? '', FILTER_VALIDATE_INT);

$libro = false;
if ($id !== false) {
    $libro = obtenerLibro($pdo, $id);
}

if ($libro === false) {
    http_response_code(404);
}

// Variable para la plantilla: $libro (array o false)
require __DIR__ . '/src/templates/ficha.tlp.php';