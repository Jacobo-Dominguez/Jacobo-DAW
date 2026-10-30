<?php
declare(strict_types=1);

require_once __DIR__ . '/funciones.php';

$pdo = conectar();

// Valores iniciales (primera carga)
$datos   = ['isbn' => '', 'titulo' => '', 'autor' => '', 'anio' => '', 'genero' => ''];
$errores = [];
$nuevoId = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $datos = [
        'isbn'   => campoTexto('isbn'),
        'titulo' => campoTexto('titulo'),
        'autor'  => campoTexto('autor'),
        'anio'   => campoTexto('anio'),
        'genero' => campoTexto('genero'),
    ];

    $errores = validarLibro($datos);

    if ($errores === []) {
        try {
            $nuevoId = insertarLibro($pdo, $datos);
        } catch (PDOException $e) {
            // 1062 = clave duplicada (ISBN repetido). Cualquier otro error, no es nuestro.
            if (($e->errorInfo[1] ?? null) !== 1062) {
                throw $e;
            }
            $errores['isbn'] = 'Ya existe un libro con ese ISBN';
        }
    }

    if ($errores !== []) {
        http_response_code(422);
    }
}

// Variables para la plantilla: $datos, $errores, $nuevoId
require __DIR__ . '/src/templates/nuevo.tlp.php';