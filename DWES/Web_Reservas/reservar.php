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

// Valores iniciales para mostrar el formulario vacío la primera vez
$errores = [];
$datos   = [
    'nombre'   => '',
    'email'    => '',
    'pista'    => '',
    'fecha'    => '',
    'hora'     => '',
    'material' => [],
    'normas'   => false,
];

// Si el formulario se envía por POST, validamos y guardamos
if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // Validamos los datos del formulario
    $resultado = validarReserva($_POST);
    $errores   = $resultado['errores'];
    $datos     = $resultado['datos'];

    // Si no hay errores, guardamos en el CSV y redirigimos
    if (empty($errores)) {
        $guardado = guardarReservaCSV(__DIR__ . '/src/data/reservas.csv', $datos);

        if ($guardado) {
            // Redirigimos a confirmación con POST-Redirect-GET
            header('Location: confirmacion.php', true, 303);
            exit;
        }

        $errores[] = 'No se pudo guardar la reserva. Comprueba los permisos de la carpeta datos/.';
    }
}

// Mostramos el template del formulario
include __DIR__ . '/src/templates/reservar.tpl.php';