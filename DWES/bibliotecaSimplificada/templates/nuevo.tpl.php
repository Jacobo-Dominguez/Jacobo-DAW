<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><title>Añadir libro</title></head>
<body>
    <h1>Añadir libro</h1>
    <?php if ($nuevoId !== null): ?>
        <p>Libro añadido con id <?= e($nuevoId) ?>.</p>
    <?php else: ?>
        <form method="post">
            <p><label>ISBN <input name="isbn" value="<?= e($datos['isbn']) ?>"></label> <?= isset($errores['isbn']) ? e($errores['isbn']) : '' ?></p>
            <p><label>Título <input name="titulo" value="<?= e($datos['titulo']) ?>"></label> <?= isset($errores['titulo']) ? e($errores['titulo']) : '' ?></p>
            <p><label>Autor <input name="autor" value="<?= e($datos['autor']) ?>"></label> <?= isset($errores['autor']) ? e($errores['autor']) : '' ?></p>
            <p><label>Año <input type="number" name="anio" value="<?= e($datos['anio']) ?>"></label> <?= isset($errores['anio']) ? e($errores['anio']) : '' ?></p>
            <p>
                <label>Género
                    <select name="genero">
                        <option value="">Elige un género</option>
                        <?php foreach ($generos as $opcion): ?>
                            <option value="<?= e($opcion) ?>" <?= $opcion === $datos['genero'] ? 'selected' : '' ?>><?= e($opcion) ?></option>
                        <?php endforeach; ?>
                    </select>
                </label>
                <?= isset($errores['genero']) ? e($errores['genero']) : '' ?>
            </p>
            <button>Guardar</button>
        </form>
    <?php endif; ?>
    <p><a href="index.php">Volver al listado</a></p>
</body>
</html>
