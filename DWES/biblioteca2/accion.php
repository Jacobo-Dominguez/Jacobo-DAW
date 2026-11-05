<?php

declare(strict_types=1);
require_once __DIR__ . '/funciones.php';

$pdo = conectar();
$mensaje = '';

if ($_SERVER['REQUEST_METHOD'] !== 'POST'){
    // Alguien ha abierto accion.php escribiendo la URL (GET)
    http_response_code(405);
    $mensaje = 'Esta accion solo se puede realizar desde el listado';
}else{
    // Recogery asegurar los tipos
    $accion = $_POST['accion'] ?? '';
    $accion = is_string($accion) ? $accion : '';
    $id = filter_var($_POST['id'] ?? '', FILTER_VALIDATE_INT);

    if($id === false){
        http_response_code(400);
        $mensaje = 'Indenticador de libro no valido';
    }elseif($accion === 'prestar'){
        $filas = cambiarDisponible($pdo, $id, 0);
        $mensaje = $filas === 0 ? 'No se ha podido cambiar el estado' : 'Libro prestado correctamente';
    }elseif($accion === 'devolver'){
        $filas = cambiarDisponible($pdo, $id, 1);
        $mensaje = $filas === 0 ? 'No se ha podido cambiar el estado' : 'Libro devuelto correctamente';
    }else{
        http_response_code(400);
        $mensaje = 'Accion no valida';
    }
}

require __DIR__ . '/templates/accion.tpl.php';