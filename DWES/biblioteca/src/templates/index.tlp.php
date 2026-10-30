<?php
/** @var mixed|string|null $genero
 *  @var array $libros;
 *  @var int $disponibles;
 */
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Biblioteca del instituto</title>
</head>
<body>
    <h1>Biblioteca del instituto</h1>

    <p>Libros disponibles: <?= e($disponibles) ?></p>

    <form method="get">
        <label>Género
            <select name="genero">
                <option value="">Todos</option>
                <?php foreach (GENEROS as $g): ?>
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
        <table border="1" cellpadding="4">
            <tr>
                <th>Título</th>
                <th>Autor</th>
                <th>Año</th>
                <th>Género</th>
                <th>Estado</th>
                <th>Acciones</th>
            </tr>
            <?php foreach ($libros as $libro): ?>
                <?php $estaDisponible = (int) $libro['disponible'] === 1; ?>
                <tr>
                    <td><a href="ficha.php?id=<?= e($libro['id']) ?>"><?= e($libro['titulo']) ?></a></td>
                    <td><?= e($libro['autor']) ?></td>
                    <td><?= e($libro['anio']) ?></td>
                    <td><?= e($libro['genero']) ?></td>
                    <td><?= $estaDisponible ? 'Disponible' : 'Prestado' ?></td>
                    <td>
                        <form method="post" action="accion.php" style="display:inline">
                            <input type="hidden" name="id" value="<?= e($libro['id']) ?>">
                            <?php if ($estaDisponible): ?>
                                <button name="accion" value="prestar">Prestar</button>
                            <?php else: ?>
                                <button name="accion" value="devolver">Devolver</button>
                            <?php endif; ?>
                        </form>
                        <form method="post" action="accion.php" style="display:inline">
                            <input type="hidden" name="id" value="<?= e($libro['id']) ?>">
                            <button name="accion" value="borrar">Borrar</button>
                        </form>
                    </td>
                </tr>
            <?php endforeach; ?>
        </table>
    <?php endif; ?>
</body>
</html>