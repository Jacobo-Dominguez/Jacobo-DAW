<?php

declare(strict_types=1);
require_once __DIR__ . '/funciones.php';

$pdo = conectar();

$generos = ['Novela', 'Ensayo', 'Poesía', 'Teatro', 'Cómic'];

// Valores iniciales (primera carga): el formulario aparece vacio
$datos = ['isbn' => '', 'titulo' => '', 'autor' => '', 'anio' => '', 'genero' => ''];
$errores = [];
$nuevoId = null; // solo tendra valor si el libro se inserta

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // 1. Recoger: cada campo deber ser texto
    foreach (array_keys($datos) as $campo) {
        $valor = $_POST[$campo] ?? '';
        $datos[$campo] = is_string($valor) ? trim($valor) : '';
    }

    //2. Validar
    if ($datos['isbn'] === '') {
        $errores['isbn'] = 'El ISBN es obligatorio';
    } elseif (mb_strlen($datos['isbn']) > 17) {
        $errores['isbn'] = 'El ISBN no puede tener mas de 17 caracteres';
    }

    if ($datos['titulo'] === '') {
        $errores['titulo'] = 'El titulo es obligatorio';
    } elseif (mb_strlen($datos['titulo']) > 150) {
        $errores['titulo'] = 'El titulo no puede tener mas de 150 caracteres';
    }

    if ($datos['autor'] === '') {
        $errores['autor'] = 'El autor es obligatorio';
    } elseif (mb_strlen($datos['autor']) > 100) {
        $errores['autor'] = 'El autor no puede tener mas de 100 caracteres';
    }

    $anioActual = (int) date('Y');
    $anio = filter_var(
        $datos['anio'],
        FILTER_VALIDATE_INT,
        ['options' => ['min_range' => 1450, 'max_range' => $anioActual]]
    );
    if ($anio === false) {
        $errores['anio'] = 'El año debe ser estar entre el 1450 y el $anioActual';
    }

    if (!in_array($datos['genero'], $generos, true)) {
        $errores['genero'] = "Eleige un genero de la lista";
    }

    // 3. Si todo es valido, insertar
    if ($errores === []) {
        try {
            $nuevoId = insertarLibro($pdo, $datos);
        } catch (PDOException $e) {
            // Solo tratamos el 1602 (clave duplicada); cualquier otro error sigue su camino
            if (($e->errorInfo[1] ?? null) != 1062) {
                throw $e;
            }
            $errores['isbn'] = 'Ya existe un libro con ese ISBN';
        }
    }

    //4. Si hay errores (de validacioin o el 1602), codigo 422
    if ($errores !== []) {
        http_response_code(422);
    }
}

require __DIR__ . '/templates/nuevo.tlp.php';
