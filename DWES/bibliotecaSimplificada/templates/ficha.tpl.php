<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><title>Ficha del libro</title></head>
<body>
    <h1>Ficha del libro</h1>
    <?php if ($libro === false): ?>
        <p>Libro no encontrado.</p>
    <?php else: ?>
        <ul>
            <li><strong>ISBN:</strong> <?= e($libro['isbn']) ?></li>
            <li><strong>Título:</strong> <?= e($libro['titulo']) ?></li>
            <li><strong>Autor:</strong> <?= e($libro['autor']) ?></li>
            <li><strong>Año:</strong> <?= e($libro['anio']) ?></li>
            <li><strong>Género:</strong> <?= e($libro['genero']) ?></li>
            <li><strong>Estado:</strong> <?= $libro['disponible'] ? 'Disponible' : 'Prestado' ?></li>
        </ul>
    <?php endif; ?>
    <p><a href="index.php">Volver al listado</a></p>
</body>
</html>
