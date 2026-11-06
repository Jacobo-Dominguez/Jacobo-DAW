<?php
require_once __DIR__ . '/funciones.php';

$mensaje = '';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    $mensaje = 'Esta acción solo se puede realizar desde el listado.';
} else {
    $id = filter_var($_POST['id'] ?? '', FILTER_VALIDATE_INT);
    $accion = $_POST['accion'] ?? '';
    if ($id === false || !is_string($accion)) {
        http_response_code(400);
        $mensaje = 'Datos de la acción no válidos.';
    } else {
        $pdo = conectar();
        try {
            if ($accion === 'prestar' || $accion === 'devolver') {
                $estado = $accion === 'devolver' ? 1 : 0;
                $cambio = cambiarDisponible($pdo, $id, $estado);
                $mensaje = $cambio ? 'Estado actualizado.' : 'No se ha podido cambiar el estado.';
            } elseif ($accion === 'borrar') {
                $borrados = borrarLibro($pdo, $id);
                $mensaje = $borrados ? 'Libro eliminado.' : 'Este libro no existe.';
                if (!$borrados) {
                    http_response_code(404);
                }
            } else {
                http_response_code(400);
                $mensaje = 'Acción no válida.';
            }
        } catch (PDOException $e) {
            if (($e->errorInfo[1] ?? null) !== 1451) {
                throw $e;
            }
            http_response_code(409);
            $mensaje = 'No se puede borrar: el libro tiene préstamos registrados.';
        }
    }
}
require __DIR__ . '/templates/accion.tpl.php';
