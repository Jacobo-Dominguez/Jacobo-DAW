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
    }elseif ($accion === 'borrar'){
        try {
            $filas = borrarLibro($pdo, $id);
            if($filas === 0){
                http_response_code(404);
                $mensaje = 'Este libro no existe';
            }else{
                $mensaje = 'Libro eliminado';
            }
        } catch (PDOException $e) {
            // Solo tratamois el 1451 (el libro tiene prestamos); el resto sigue su camino
            if(($e->errorInfo[1] ?? null) !== 1451){
                throw $e;
            }
            http_response_code(409);
            $mensaje = 'No se puede borrar: el libro tiene prestamos registrados';
        }
    }else{
        http_response_code(400);
        $mensaje = 'Accion no valida';
    }
}

require __DIR__ . '/templates/accion.tpl.php';