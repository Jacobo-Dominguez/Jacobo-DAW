<?php
/** @var array|false $libro */
?>


<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Ficha del libro</title>
</head>
<body>
<?php if ($libro === false): ?>
    <p>Libro no encontrado</p>
<?php else: ?>
    <h1><?= e($libro['titulo']) ?></h1>
    <ul>
        <li>ID: <?= e($libro['id']) ?></li>
        <li>ISBN: <?= e($libro['isbn']) ?></li>
        <li>Autor: <?= e($libro['autor']) ?></li>
        <li>Año: <?= e($libro['anio']) ?></li>
        <li>Género: <?= e($libro['genero']) ?></li>
        <li>Estado: <?= (int) $libro['disponible'] === 1 ? 'Disponible' : 'Prestado' ?></li>
    </ul>
<?php endif; ?>
    <p><a href="index.php">Volver al listado</a></p>
</body>
</html>