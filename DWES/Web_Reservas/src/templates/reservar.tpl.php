<?php
/**
 * Template: Formulario de nueva reserva
 *
 * @var array $errores  Array de mensajes de error (vacío si no hay errores)
 * @var array $datos    Array con los datos del formulario (para repopular campos)
 *                      Claves: nombre, email, pista, fecha, hora, material (array), normas (bool)
 */
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nueva reserva – Polideportivo</title>
</head>
<body>

<h1>Polideportivo del instituto</h1>

<nav>
    <a href="index.php">Reservas</a> |
    <a href="reservar.php">Nueva reserva</a>
</nav>

<h2>Nueva reserva</h2>

<!-- Mensajes de error -->
<?php if (!empty($errores)): ?>
    <section>
        <h3>Revisa los siguientes errores</h3>
        <ul>
            <?php foreach (array_unique($errores) as $error): ?>
                <li><?php echo htmlspecialchars($error); ?></li>
            <?php endforeach; ?>
        </ul>
    </section>
<?php endif; ?>

<!-- Formulario POST -->
<form method="POST" action="reservar.php">

    <label for="nombre">Nombre</label>
    <input
        type="text"
        id="nombre"
        name="nombre"
        minlength="2"
        maxlength="60"
        required
        value="<?php echo htmlspecialchars($datos['nombre']); ?>"
    >

    <label for="email">Email</label>
    <input
        type="email"
        id="email"
        name="email"
        required
        value="<?php echo htmlspecialchars($datos['email']); ?>"
    >

    <label for="pista">Pista</label>
    <select id="pista" name="pista" required>
        <option value="">Selecciona una pista</option>
        <?php foreach (PISTAS_VALIDAS as $pista): ?>
            <option
                value="<?php echo htmlspecialchars($pista); ?>"
                <?php echo ($datos['pista'] === $pista) ? 'selected' : ''; ?>
            >
                <?php echo htmlspecialchars($pista); ?>
            </option>
        <?php endforeach; ?>
    </select>

    <label for="fecha">Fecha</label>
    <input
        type="date"
        id="fecha"
        name="fecha"
        min="<?php echo date('Y-m-d'); ?>"
        max="<?php echo date('Y-m-d', strtotime('+14 days')); ?>"
        required
        value="<?php echo htmlspecialchars($datos['fecha']); ?>"
    >

    <fieldset>
        <legend>Hora</legend>
        <?php foreach (HORAS_VALIDAS as $hora): ?>
            <label>
                <input
                    type="radio"
                    name="hora"
                    value="<?php echo htmlspecialchars($hora); ?>"
                    <?php echo ($datos['hora'] === $hora) ? 'checked' : ''; ?>
                    required
                >
                <?php echo htmlspecialchars($hora); ?>
            </label>
        <?php endforeach; ?>
    </fieldset>

    <fieldset>
        <legend>Material (opcional)</legend>
        <?php foreach (MATERIALES_VALIDOS as $m): ?>
            <label>
                <input
                    type="checkbox"
                    name="material[]"
                    value="<?php echo htmlspecialchars($m); ?>"
                    <?php echo in_array($m, $datos['material'], true) ? 'checked' : ''; ?>
                >
                <?php echo htmlspecialchars(ucfirst($m)); ?>
            </label>
        <?php endforeach; ?>
    </fieldset>

    <label>
        <input
            type="checkbox"
            name="normas"
            value="1"
            <?php echo $datos['normas'] ? 'checked' : ''; ?>
            required
        >
        Acepto las normas del polideportivo.
    </label>

    <br>
    <button type="submit">Reservar</button>

</form>

</body>
</html>
