<?php
require_once __DIR__ . '/funciones.php';

$generos = ['Novela', 'Ensayo', 'Poesía', 'Teatro', 'Cómic'];
$datos = ['isbn' => '', 'titulo' => '', 'autor' => '', 'anio' => '', 'genero' => ''];
$errores = [];
$nuevoId = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    foreach (array_keys($datos) as $campo) {
        $entrada = $_POST[$campo] ?? '';
        $datos[$campo] = is_string($entrada) ? trim($entrada) : '';
    }
    if ($datos['isbn'] === '' || mb_strlen($datos['isbn']) > 17) {
        $errores['isbn'] = 'El ISBN es obligatorio y admite hasta 17 caracteres.';
    }
    if ($datos['titulo'] === '' || mb_strlen($datos['titulo']) > 150) {
        $errores['titulo'] = 'El título es obligatorio y admite hasta 150 caracteres.';
    }
    if ($datos['autor'] === '' || mb_strlen($datos['autor']) > 100) {
        $errores['autor'] = 'El autor es obligatorio y admite hasta 100 caracteres.';
    }

    $anio = filter_var($datos['anio'], FILTER_VALIDATE_INT, [
        'options' => ['min_range' => 1450, 'max_range' => (int) date('Y')],
    ]);
    if ($anio === false) {
        $errores['anio'] = 'Introduce un año entre 1450 y ' . date('Y') . '.';
    }
    if (!in_array($datos['genero'], $generos, true)) {
        $errores['genero'] = 'Elige un género de la lista.';
    }

    if ($errores === []) {
        try {
            $nuevoId = insertarLibro(conectar(), $datos);
        } catch (PDOException $e) {
            if (($e->errorInfo[1] ?? null) !== 1062) throw $e;
            $errores['isbn'] = 'Ya existe un libro con ese ISBN.';
        }
    }
    if ($errores !== []) {
        http_response_code(422);
    }
}
require __DIR__ . '/templates/nuevo.tpl.php';
