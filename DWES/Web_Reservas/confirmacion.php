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
define('PISTAS_VALIDAS',     ['Pádel 1', 'Pádel 2', 'Baloncesto', 'Tenis']);
define('HORAS_VALIDAS',      ['16:00', '17:00', '18:00', '19:00', '20:00', '21:00']);
define('MATERIALES_VALIDOS', ['raquetas', 'balón', 'petos']);

// ─────────────────────────────────────────────────────────────────
// Includes
// ─────────────────────────────────────────────────────────────────
include __DIR__ . '/src/functions.php';

// ─────────────────────────────────────────────────────────────────
// Lógica del controlador
// ─────────────────────────────────────────────────────────────────

// Leemos todas las reservas para mostrar la última (la recién creada)
$reservas = getCSVData(__DIR__ . '/src/data/reservas.csv');

// La confirmación muestra la última reserva guardada
// (la que acabamos de añadir al final del CSV)
$ultimaReserva = !empty($reservas) ? end($reservas) : null;

// Incluimos el template de confirmación
include __DIR__ . '/src/templates/confirmacion.tpl.php';
