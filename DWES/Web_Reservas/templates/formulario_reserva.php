<?php
$datos = $datos ?? [
    'nombre' => '',
    'email' => '',
    'pista' => '',
    'fecha' => '',
    'hora' => '',
    'material' => [],
    'normas' => false
];

$errores = $errores ?? [];
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Nueva reserva</title>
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
        <h2>Nueva reserva</h2>

        <?php if (!empty($errores)): ?>
            <section>
                <h3>Revisa los siguientes errores</h3>
                <ul>
                    <?php foreach (array_unique($errores) as $error): ?>
                        <li><?= e($error) ?></li>
                    <?php endforeach; ?>
                </ul>
            </section>
        <?php endif; ?>

        <form method="POST" action="reservar.php">
            <label for="nombre">Nombre</label>
            <input type="text" id="nombre" name="nombre" minlength="2" maxlength="60" required value="<?= e($datos['nombre']) ?>">

            <label for="email">Email</label>
            <input type="email" id="email" name="email" required value="<?= e($datos['email']) ?>">

            <label for="pista">Pista</label>
            <select id="pista" name="pista" required>
                <option value="">Selecciona una pista</option>
                <?php foreach (obtenerPistas() as $p): ?>
                    <option value="<?= e($p) ?>" <?= $datos['pista'] === $p ? 'selected' : '' ?>>
                        <?= e($p) ?>
                    </option>
                <?php endforeach; ?>
            </select>

            <label for="fecha">Fecha</label>
            <input type="date" id="fecha" name="fecha" min="<?= date('Y-m-d') ?>" max="<?= date('Y-m-d', strtotime('+14 days')) ?>" required value="<?= e($datos['fecha']) ?>">

            <fieldset>
                <legend>Hora</legend>
                <?php foreach (obtenerHoras() as $h): ?>
                    <label>
                        <input type="radio" name="hora" value="<?= e($h) ?>" <?= $datos['hora'] === $h ? 'checked' : '' ?> required>
                        <?= e($h) ?>
                    </label>
                <?php endforeach; ?>
            </fieldset>

            <fieldset>
                <legend>Material (opcional)</legend>
                <?php foreach (obtenerMateriales() as $m): ?>
                    <label>
                        <input type="checkbox" name="material[]" value="<?= e($m) ?>" <?= in_array($m, $datos['material'], true) ? 'checked' : '' ?>>
                        <?= e(ucfirst($m)) ?>
                    </label>
                <?php endforeach; ?>
            </fieldset>

            <label>
                <input type="checkbox" name="normas" value="1" <?= $datos['normas'] ? 'checked' : '' ?> required>
                Acepto las normas del polideportivo.
            </label>

            <button type="submit">Reservar</button>
        </form>
    </main>

    <footer>
        <p>Polideportivo del instituto</p>
    </footer>
</body>
</html>