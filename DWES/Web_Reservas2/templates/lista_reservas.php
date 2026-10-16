<?php
$pista = $pista ?? '';
$fecha = $fecha ?? '';
$reservas = $reservas ?? [];
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Reservas del polideportivo</title>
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
        <h2>Listado de reservas</h2>

        <form method="GET" action="index.php">
            <label for="pista">Filtrar por pista</label>
            <select id="pista" name="pista">
                <option value="">Todas las pistas</option>

                <?php foreach (obtenerPistas() as $p): ?>
                    <option value="<?= e($p) ?>" <?= $pista === $p ? 'selected' : '' ?>>
                        <?= e($p) ?>
                    </option>
                <?php endforeach; ?>
            </select>

            <label for="fecha">Filtrar por fecha</label>
            <input type="date" id="fecha" name="fecha" value="<?= e($fecha) ?>">

            <button type="submit">Filtrar</button>
            <a href="index.php">Quitar filtros</a>
        </form>

        <?php if (empty($reservas)): ?>
            <p>No se han encontrado reservas.</p>
        <?php else: ?>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Pista</th>
                        <th>Fecha</th>
                        <th>Hora</th>
                        <th>Materiales</th>
                        <th>Normas aceptadas</th>
                        <th>Detalle</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($reservas as $r): ?>
                        <tr>
                            <td><?= e($r['id']) ?></td>
                            <td><?= e($r['nombre'] ?? '') ?></td>
                            <td><?= e($r['pista'] ?? '') ?></td>
                            <td><?= e($r['fecha'] ?? '') ?></td>
                            <td><?= e($r['hora'] ?? '') ?></td>
                            <td>
                                <?php if (!empty($r['materiales'])): ?>
                                    <?= e(implode(', ', $r['materiales'])) ?>
                                <?php else: ?>
                                    Ninguno
                                <?php endif; ?>
                            </td>
                            <td><?= !empty($r['normas']) ? 'Sí' : 'No' ?></td>
                            <td>
                                <a href="confirmacion.php?id=<?= e($r['id']) ?>">Ver</a>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        <?php endif; ?>
    </main>

    <footer>
        <p>Polideportivo del instituto</p>
    </footer>
</body>
</html>