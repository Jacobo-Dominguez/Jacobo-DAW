<?php
/**
 * Template: Listado de reservas con filtros
 *
 * @var array $reservas  Array de reservas (cada una es un array asociativo del CSV)
 * @var array $filtros   Array con los filtros válidos activos ('pista' y/o 'fecha')
 */
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Listado de reservas – Polideportivo</title>
</head>
<body>

<h1>Listado de reservas</h1>

<nav>
    <a href="index.php">Reservas</a> |
    <a href="reservar.php">Nueva reserva</a>
</nav>

<!-- Formulario de filtros (GET) -->
<form method="get" action="./">
    <fieldset>
        <legend>Filtros</legend>

        <label for="filtroPista">Pista</label>
        <select name="pista" id="filtroPista">
            <option value="">Seleccionar...</option>
            <?php foreach (PISTAS_VALIDAS as $pista): ?>
                <option
                    value="<?php echo htmlspecialchars($pista); ?>"
                    <?php echo (isset($filtros['pista']) && $filtros['pista'] === $pista) ? 'selected' : ''; ?>
                >
                    <?php echo htmlspecialchars($pista); ?>
                </option>
            <?php endforeach; ?>
        </select>

        <label for="fecha">Fecha</label>
        <input
            type="date"
            name="fecha"
            id="fecha"
            value="<?php echo isset($filtros['fecha']) ? htmlspecialchars($filtros['fecha']) : ''; ?>"
        >

        <button type="submit">Filtrar</button>
        <a href="./">Quitar filtros</a>
    </fieldset>
</form>

<!-- Tabla de reservas -->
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
        <?php if (empty($reservas)): ?>
            <tr>
                <td colspan="6">No se han encontrado reservas.</td>
            </tr>
        <?php else: ?>
            <?php foreach ($reservas as $reserva): ?>
                <tr>
                    <?php foreach ($reserva as $campo): ?>
                        <td><?php echo htmlspecialchars($campo); ?></td>
                    <?php endforeach; ?>
                </tr>
            <?php endforeach; ?>
        <?php endif; ?>
    </tbody>
</table>

</body>
</html>
