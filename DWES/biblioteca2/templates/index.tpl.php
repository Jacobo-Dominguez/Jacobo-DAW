<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Biblioteca</title>
</head>

<body>
    <h1>Biblioteca</h1>

    <p>Libros disponibles: <?= e($disponibles) ?></p>
    <form method="get">
        <label>Género
            <select name="genero">
                <option value="">Todos</option>
                <?php foreach ($generos as $g): ?>
                    <option value="<?= e($g) ?>" <?= $g === $genero ? 'selected' : '' ?>><?= e($g) ?></option>
                <?php endforeach; ?>
            </select>
        </label>
        <button>Filtrar</button>
    </form>

    <p><a href="nuevo.php">Añadir libro</a></p>

    <?php if ($libros === []): ?>
        <p>No hay libros de ese género</p>
    <?php else: ?>
        <table border="1">
            <thead>
                <tr>
                    <th>Título</th>
                    <th>Autor</th>
                    <th>Año</th>
                    <th>Género</th>
                    <th>Estado</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($libros as $libro): ?>
                    <tr>
                        <td><a href="ficha.php?id=<?= e($libro['id']) ?>"><?= e($libro['titulo']) ?></a></td>
                        <td><?= e($libro['autor']) ?></td>
                        <td><?= e($libro['anio']) ?></td>
                        <td><?= e($libro['genero']) ?></td>
                        <td><?= e($libro['disponible'] == 1 ? 'Disponible' : 'Prestado') ?></td>
                    </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    <?php endif; ?>
</body>

</html>