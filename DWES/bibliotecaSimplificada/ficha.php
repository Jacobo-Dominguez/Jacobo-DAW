<?php
require_once __DIR__ . '/funciones.php';

$id = filter_var($_GET['id'] ?? '', FILTER_VALIDATE_INT);
$libro = $id === false ? false : obtenerLibro(conectar(), $id);
if ($libro === false) {
    http_response_code(404);
}
require __DIR__ . '/templates/ficha.tpl.php';
