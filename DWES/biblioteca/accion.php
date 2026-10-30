<?php
declare(strict_types=1);

require_once __DIR__ . '/funciones.php';

$mensaje = '';

// Estas acciones modifican datos: solo se admiten por POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    $mensaje = 'Acción no permitida';
} else {
    $pdo = conectar();

    // Todo llega como texto: validamos el id y la acción
    $id     = filter_var($_POST['id'] ?? '', FILTER_VALIDATE_INT);
    $accion = $_POST['accion'] ?? '';

    if ($id === false || !is_string($accion) || !in_array($accion, ['prestar', 'devolver', 'borrar'], true)) {
        http_response_code(400);
        $mensaje = 'Petición no válida';
    } elseif ($accion === 'prestar' || $accion === 'devolver') {
        // prestar -> disponible = 0; devolver -> disponible = 1
        $filas = cambiarDisponible($pdo, $id, $accion === 'devolver' ? 1 : 0);

        if ($filas === 0) {
            http_response_code(409);
            $mensaje = 'No se ha podido cambiar el estado';
        } else {
            $mensaje = $accion === 'prestar' ? 'Libro prestado' : 'Libro devuelto';
        }
    } else { // borrar
        try {
            $filas = borrarLibro($pdo, $id);
            if ($filas === 0) {
                http_response_code(404);
                $mensaje = 'Ese libro no existe';
            } else {
                $mensaje = 'Libro eliminado';
            }
        } catch (PDOException $e) {
            // 1451 = otra tabla (prestamos) referencia este libro
            if (($e->errorInfo[1] ?? null) !== 1451) {
                throw $e; // cualquier otro error no lo sabemos tratar
            }
            http_response_code(409);
            $mensaje = 'No se puede borrar: el libro tiene préstamos registrados';
        }
    }
}

// Variable para la plantilla: $mensaje
require __DIR__ . '/src/templates/accion.tlp.php';