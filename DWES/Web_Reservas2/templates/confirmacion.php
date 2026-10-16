<?php
$reserva = $reserva ?? null;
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
        <nav>
            <a href="index.php">Reservas</a>
            <a href="reservar.php">Nueva reserva</a>
        </nav>
    </header>

    <main>
        <?php if ($reserva === null): ?>
            <h2>Reserva no encontrada</h2>
            <p>No existe ninguna reserva con ese identificador.</p>
        <?php else: ?>
            <h2>Reserva confirmada</h2>
            <p>Tu reserva se ha guardado correctamente.</p>

            <dl>
                <dt>Identificador</dt>
                <dd><?= e($reserva['id']) ?></dd>

                <dt>Nombre</dt>
                <dd><?= e($reserva['nombre'] ?? '') ?></dd>

                <dt>Email</dt>
                <dd><?= e($reserva['email'] ?? '') ?></dd>

                <dt>Pista</dt>
                <dd><?= e($reserva['pista'] ?? '') ?></dd>

                <dt>Fecha</dt>
                <dd><?= e($reserva['fecha'] ?? '') ?></dd>

                <dt>Hora</dt>
                <dd><?= e($reserva['hora'] ?? '') ?></dd>

                <dt>Materiales</dt>
                <dd>
                    <?php if (!empty($reserva['materiales'])): ?>
                        <?= e(implode(', ', $reserva['materiales'])) ?>
                    <?php else: ?>
                        Ninguno
                    <?php endif; ?>
                </dd>

                <dt>Normas aceptadas</dt>
                <dd><?= !empty($reserva['normas']) ? 'Sí' : 'No' ?></dd>
            </dl>
        <?php endif; ?>

        <p><a href="index.php">Volver al listado</a></p>
        <p><a href="reservar.php">Hacer otra reserva</a></p>
    </main>

    <footer>
        <p>Polideportivo del instituto</p>
    </footer>
</body>
</html>