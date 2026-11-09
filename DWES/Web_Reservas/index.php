<?php

// ─────────────────────────────────────────────────────────────────
// Inicialización del entorno (solo en desarrollo)
// ─────────────────────────────────────────────────────────────────
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// ─────────────────────────────────────────────────────────────────
// Definición de constantes globales
// ─────────────────────────────────────────────────────────────────
define('PISTAS_VALIDAS',    ['Pádel 1', 'Pádel 2', 'Baloncesto', 'Tenis']);
define('HORAS_VALIDAS',     ['16:00', '17:00', '18:00', '19:00', '20:00', '21:00']);
define('MATERIALES_VALIDOS', ['raquetas', 'balón', 'petos']);

// ─────────────────────────────────────────────────────────────────
// Includes
// ─────────────────────────────────────────────────────────────────
include __DIR__ . '/src/functions.php';

// ─────────────────────────────────────────────────────────────────
// Lógica del controlador
// ─────────────────────────────────────────────────────────────────

// 1. Leemos todas las reservas del CSV
$reservas = getCSVData(__DIR__ . '/src/data/reservas.csv');

// 2. Obtenemos los filtros válidos de la query string (?pista=...&fecha=...)
$filtros = getValidFiltersFromQueryString();

// 3. Si hay filtros, filtramos el array de reservas
if (!empty($filtros)) {
    $reservas = array_filter($reservas, function ($reserva) use ($filtros) {
        return filtraFechaPista($reserva, $filtros);
    });
}

// 4. Incluimos el template que muestra los datos
include __DIR__ . '/src/templates/index.tpl.php';
