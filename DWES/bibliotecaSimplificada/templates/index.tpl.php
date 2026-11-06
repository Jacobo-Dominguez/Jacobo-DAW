<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><title>Biblioteca</title></head>
<body>
    <h1>Biblioteca</h1>
    <p>Libros disponibles: <?= e($disponibles) ?></p>

    <form method="get">
        <label>Género
            <select name="genero">
                <option value="">Todos</option>
                <?php foreach ($generos as $opcion): ?>
                    <option value="<?= e($opcion) ?>" <?= $opcion === $genero ? 'selected' : '' ?>><?= e($opcion) ?></option>
                <?php endforeach; ?>
            </select>
        </label>
        <button>Filtrar</button>
    </form>
    <p><a href="nuevo.php">Añadir libro</a></p>

    <?php if ($libros === []): ?>
        <p>No hay libros para mostrar.</p>
    <?php else: ?>
        <table border="1">
            <thead><tr><th>Título</th><th>Autor</th><th>Año</th><th>Género</th><th>Estado</th><th>Acciones</th></tr></thead>
            <tbody>
                <?php foreach ($libros as $libro): ?>
                    <tr>
                        <td><a href="ficha.php?id=<?= e($libro['id']) ?>"><?= e($libro['titulo']) ?></a></td>
                        <td><?= e($libro['autor']) ?></td>
                        <td><?= e($libro['anio']) ?></td>
                        <td><?= e($libro['genero']) ?></td>
                        <td><?= $libro['disponible'] ? 'Disponible' : 'Prestado' ?></td>
                        <td>
                            <form method="post" action="accion.php">
                                <input type="hidden" name="id" value="<?= e($libro['id']) ?>">
                                <button name="accion" value="<?= $libro['disponible'] ? 'prestar' : 'devolver' ?>">
                                    <?= $libro['disponible'] ? 'Prestar' : 'Devolver' ?>
                                </button>
                                <button name="accion" value="borrar">Borrar</button>
                            </form>
                        </td>
                    </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    <?php endif; ?>
</body>
</html>
