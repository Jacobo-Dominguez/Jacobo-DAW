<?php

require_once __DIR__ . '/src/functions.php';

$fichero = __DIR__ . '/datos/reservas.csv';

// Valores iniciales para mostrar el formulario vacío.
$errores = [];
$datos = ['nombre' => '', 'email' => '', 'pista' => '', 'fecha' => '',
    'hora' => '', 'material' => [], 'normas' => false];

// Procesamos el formulario cuando se envía por POST.
if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // Validamos los datos recibidos.
    $resultado = validarReserva($_POST);
    $errores = $resultado['errores'];
    $datos = $resultado['datos'];

    // Solo guardamos si no hay errores.
    if (empty($errores)) {
        $id = guardarReserva($fichero, $datos);

        if ($id !== false) {
            header('Location: confirmacion.php?id=' . $id, true, 303);
            exit;
        }

        $errores[] = 'No se ha podido guardar la reserva. Comprueba los permisos de la carpeta datos.';
    }
}

// Mostramos el formulario.
require __DIR__ . '/templates/formulario_reserva.php';