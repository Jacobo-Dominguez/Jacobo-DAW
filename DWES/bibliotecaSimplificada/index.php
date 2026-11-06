<?php
require_once __DIR__ . '/funciones.php';

$generos = ['Novela', 'Ensayo', 'Poesía', 'Teatro', 'Cómic'];
$genero = $_GET['genero'] ?? '';
if (!is_string($genero) || !in_array($genero, $generos, true)) {
    $genero = '';
}

$pdo = conectar();
$disponibles = contarDisponibles($pdo);
$libros = listarLibros($pdo, $genero === '' ? null : $genero);
require __DIR__ . '/templates/index.tpl.php';
