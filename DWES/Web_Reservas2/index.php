<?php

require_once __DIR__ . '/src/functions.php';

$fichero = __DIR__ . '/datos/reservas.csv';

// Recogemos los filtros enviados por GET.
$pista = $_GET['pista'] ?? '';
$fecha = $_GET['fecha'] ?? '';

// Validamos el filtro de pista.
if (!is_string($pista) || !in_array($pista, array_merge([''], obtenerPistas()), true)) {
    $pista = '';
}

// Validamos el filtro de fecha.
if (!is_string($fecha)) {
    $fecha = '';
}

if ($fecha !== '') {
    $fechaObjeto = DateTimeImmutable::createFromFormat('!Y-m-d', $fecha);

    if (!$fechaObjeto || $fechaObjeto->format('Y-m-d') !== $fecha) {
        $fecha = '';
    }
}

// Leemos y filtramos las reservas.
$reservas = leerReservas($fichero);
$reservas = filtrarReservas($reservas, $pista, $fecha);

// Mostramos el listado.
require __DIR__ . '/templates/lista_reservas.php';