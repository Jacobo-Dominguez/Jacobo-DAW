<?php
/**
 * @var array $libro
 */
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ficha del libro</title>
</head>
<body>
    <h1>Ficha del libro</h1>
    <?php if($libro === false): ?>
        <P> Libro no encontrado </p>
    <?php else: ?>
        <ul>
            <li><strong>ISBN:</strong> <?= e($libro['isbn']) ?></li>
            <li><strong>Titulo:</strong> <?= e($libro['titulo']) ?></li>
            <li><strong>Autor:</strong> <?= e($libro['autor']) ?></li>
            <li><strong>Año:</strong> <?= e($libro['anio']) ?></li>
            <li><strong>Genero:</strong> <?= e($libro['genero']) ?></li>
            <li><strong>Estado:</strong> <?= e($libro['disponible'] == 1 ? 'Disponible' : 'Prestado') ?></li>
        </ul>
    <?php endif; ?>
    <p><a href="index.php"> Volver al listado </a></p>
</body>
</html>