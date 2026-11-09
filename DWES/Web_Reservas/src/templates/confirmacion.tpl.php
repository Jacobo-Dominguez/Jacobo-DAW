<?php
/**
 * Template: Confirmación de reserva
 *
 * @var array|null $ultimaReserva  La última reserva guardada, o null si no hay ninguna.
 *                                 Es un array asociativo con las cabeceras del CSV como claves:
 *                                 nombre, email, pista, fecha, hora, material
 */
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reserva confirmada – Polideportivo</title>
</head>
<body>

<h1>Polideportivo del instituto</h1>

<nav>
    <a href="index.php">Reservas</a> |
    <a href="reservar.php">Nueva reserva</a>
</nav>

<?php if ($ultimaReserva === null): ?>

    <h2>Error</h2>
    <p>No se encontró ninguna reserva guardada.</p>

<?php else: ?>

    <h2>¡Reserva confirmada!</h2>
    <p>Tu reserva se ha guardado correctamente.</p>

    <table>
        <thead>
            <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Pista</th>
                <th>Fecha</th>
                <th>Hora</th>
                <th>Material</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <?php foreach ($ultimaReserva as $campo): ?>
                    <td><?php echo htmlspecialchars($campo); ?></td>
                <?php endforeach; ?>
            </tr>
        </tbody>
    </table>

<?php endif; ?>

<p><a href="index.php">Volver al listado</a></p>
<p><a href="reservar.php">Hacer otra reserva</a></p>

</body>
</html>
