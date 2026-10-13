<?php 

/* 
confirmacion.php (GET): recibe el número de reserva por la URL y muestra sus datos. Si no existe, 404.
*/

$fichero = __DIR__ . '/datos/reservas.csv';
$id = $_GET['id'] ?? '';

if (!is_string($id) || !preg_match('/^[1-9][0-9]*$/', $id)) {
    http_response_code(404);
    exit('404 - Reserva no encontrada');
}

$reserva = null;

if (is_readable($fichero)) {
    foreach (file($fichero, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $linea) {
        $r = json_decode($linea, true);

        if (is_array($r) && isset($r['id']) && (string)$r['id'] === $id) {
            $reserva = $r;
            break;
        }
    }
}

if (!$reserva) {
    http_response_code(404);
    exit('404 - Reserva no encontrada');
}

function e($texto) {
    return htmlspecialchars((string)$texto, ENT_QUOTES, 'UTF-8');
}

?>

<!DOCTYPE html>

<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Confirmación de reserva</title>
    <link rel="stylesheet" href="https://cdn.simplecss.org/simple.min.css">
</head>
<body>
<header>
    <h1>Polideportivo del instituto</h1>
</header>

<main>
    <section>
        <h2 class="exito">Reserva confirmada</h2>
    <p><strong>Número:</strong> <?= e($reserva['id']) ?></p>
    <p><strong>Nombre:</strong> <?= e($reserva['nombre']) ?></p>
    <p><strong>Email:</strong> <?= e($reserva['email']) ?></p>
    <p><strong>Pista:</strong> <?= e($reserva['pista']) ?></p>
    <p><strong>Fecha:</strong> <?= e($reserva['fecha']) ?></p>
    <p><strong>Hora:</strong> <?= e($reserva['hora']) ?></p>
    <p><strong>Material:</strong>
        <?= e(implode(', ', $reserva['material'] ?? [])) ?: 'Ninguno' ?>
    </p>
    <p><strong>Normas aceptadas:</strong>
        <?= !empty($reserva['normas']) ? 'Sí' : 'No' ?>
    </p>

    <a class="boton" href="index.php">Volver al listado</a>
    <a class="boton" href="reservar.php">Nueva reserva</a>
</section>
</main>
<footer>Polideportivo del instituto</footer>
</body>
</html>