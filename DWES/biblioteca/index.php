<?php

declare(strict_types=1);
require_once __DIR__ . '/funciones.php';

$pdo = conectar();

// Géneros validos: sirven para generar el <select> y para validar lo que llega
$generos = ['Novela', 'Ensayo', 'Poesía', 'Teatro', 'Cómic'];

// Leer el filtro de la URL (puede no existir o llegar como array)
$genero = $_GET['genero'] ?? '';
if (!is_string($genero) || !in_array($genero, $generos, true)) {
    $genero = ''; // Cualquier valor no valido esquivale a "Todos"
}

// Pedir los datos a las funciones
$disponibles = contarDisponibles($pdo);
$libros = listarLibros($pdo, $genero);

// Pintarlo
require __DIR__ . '/templates/index.tpl.php';