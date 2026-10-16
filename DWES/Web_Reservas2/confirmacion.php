<?php

require_once __DIR__ . '/src/functions.php';

$fichero = __DIR__ . '/datos/reservas.csv';

// Recogemos el ID enviado por la URL.
$id = $_GET['id'] ?? '';

// Buscamos la reserva.
$reserva = is_string($id) && ctype_digit($id)
    ? buscarReservaPorId($fichero, $id)
    : null;

// Si no existe, respondemos con un error 404.
if ($reserva === null) {
    http_response_code(404);
}

// Mostramos el resultado.
require __DIR__ . '/templates/confirmacion.php';