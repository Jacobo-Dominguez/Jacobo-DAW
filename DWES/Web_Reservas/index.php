<?php

/* 

index.php (GET): listado de reservas. Lee datos/reservas.csv y muestra una tabla. Permite
filtrar por pista y por fecha con un formulario GET, de modo que la URL filtrada se pueda
guardar en marcadores. Si no hay reservas, muestra «No hay reservas» sin ningún aviso 

*/

$fichero = __DIR__ . "/datos/reservas.csv";
$pistas = ['Pádel 1', 'Pádel 2', 'Tenis', 'Baloncesto'];

function e($texto){
    return htmlspecialchars((string)$texto, ENT_QUOTES, 'UTF-8');
}

$reservas = [];

if (is_readable($fichero)) {
    $contenido = file_get_contents($fichero);
    foreach (explode("\n", $contenido) as $linea) {
        $r = json_decode(trim($linea), true);
        if (is_array($r) && isset($r['id'])) {
            $reservas[] = $r;
        }
    }
}

$pista = $_GET['pista'] ?? '';
$fecha = $_GET['fecha'] ?? '';

// Comprobamos que la pista sea un texto y esté en la lista permitida.
if (!is_string($pista) || !in_array($pista, array_merge([''], $pistas), true)) {
    $pista = '';
}

if (!is_string($fecha)) {
    $fecha = '';
}


// Si se ha indicado una fecha, comprobamos que tenga el formato correcto.
if ($fecha !== '') {
    // Si no es una fecha válida o no coincide con el formato esperado, 
    // dejamos el filtro de fecha vacío.
    $d = DateTimeImmutable::createFromFormat('!Y-m-d', $fecha);
    if (!$d || $d->format('Y-m-d') !== $fecha) {
        $fecha = '';
    }
}

// Filtramos las reservas según la pista y la fecha seleccionadas.
$reservas = array_filter($reservas, function ($r) use ($pista, $fecha) {
    return (!$pista || ($r['pista'] ?? '') === $pista)
        && (!$fecha || ($r['fecha'] ?? '') === $fecha);
});

// Ordenamos las reservas primero por fecha y después por hora, 
// de la más temprana a la más tardía.
usort($reservas, fn($a, $b) => [$a['fecha'], $a['hora']] <=> [$b['fecha'], $b['hora']]);
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reservas del polideportivo</title>
    <link rel="stylesheet" href="https://cdn.simplecss.org/simple.min.css">
</head>

<body>
    <header>
        <h1>Polideportivo del instituto</h1>
        <nav>
            <a href="index.php">Reservas</a>
            <a href="reservar.php">Reservar</a>
        </nav>
    </header>

    <main>
        <section>
            <h2>Filtrar reservas</h2>
            <form method="GET">
                <label for="pista">Pista</label>
                <select name="pista" id="pista">
                    <option value="">Todas</option>
                    <?php foreach ($pistas as $p): ?>
                        <option value="<?= e($p) ?>" <?= $pista === $p ? 'selected' : '' ?>>
                            <?= e($p) ?>
                        </option>
                    <?php endforeach; ?>
                </select>


                <label for="fecha">Fecha</label>
                <input type="date" name="fecha" id="fecha" value="<?= e($fecha) ?>">

                <button type="submit">Filtrar</button>
                <a class="boton" href="index.php">Limpiar</a>
            </form>
        </section>

        <section>
            <h2>Reservas</h2>

            <?php if (!$reservas): ?>
                <p>No hay reservas</p>
            <?php else: ?>
                <div class="tabla">
                    <table>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Pista</th>
                            <th>Fecha</th>
                            <th>Hora</th>
                            <th>Material</th>
                            <th>Detalles</th>
                        </tr>
                        <?php foreach ($reservas as $r): ?>
                            <tr>
                                <td><?= e($r['id']) ?></td>
                                <td><?= e($r['nombre']) ?></td>
                                <td><?= e($r['pista']) ?></td>
                                <td><?= e($r['fecha']) ?></td>
                                <td><?= e($r['hora']) ?></td>
                                <td><?= e(implode(', ', $r['material'] ?? [])) ?></td>
                                <td><a href="confirmacion.php?id=<?= urlencode((string)$r['id']) ?>">Ver</a></td>
                            </tr>
                        <?php endforeach; ?>
                    </table>
                </div>
            <?php endif; ?>

            <a class="boton" href="reservar.php">Nueva reserva</a>
        </section>
    </main>
    <footer>Polideportivo del instituto</footer>
</body>

</html>