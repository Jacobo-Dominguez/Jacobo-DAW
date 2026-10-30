<?php
/** @var array|mixed $datos;
 */
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Añadir libro</title>
</head>
<body>
    <h1>Añadir libro</h1>

<?php if ($nuevoId !== null): ?>
    <p>Libro añadido con id <?= e($nuevoId) ?></p>
    <p><a href="index.php">Volver al listado</a></p>
<?php else: ?>
    <form method="post">
        <p>
            <label>ISBN <input name="isbn" value="<?= e($datos['isbn']) ?>"></label>
            <?php if (isset($errores['isbn'])): ?><span style="color:red"><?= e($errores['isbn']) ?></span><?php endif; ?>
        </p>
        <p>
            <label>Título <input name="titulo" value="<?= e($datos['titulo']) ?>"></label>
            <?php if (isset($errores['titulo'])): ?><span style="color:red"><?= e($errores['titulo']) ?></span><?php endif; ?>
        </p>
        <p>
            <label>Autor <input name="autor" value="<?= e($datos['autor']) ?>"></label>
            <?php if (isset($errores['autor'])): ?><span style="color:red"><?= e($errores['autor']) ?></span><?php endif; ?>
        </p>
        <p>
            <label>Año <input type="number" name="anio" value="<?= e($datos['anio']) ?>"></label>
            <?php if (isset($errores['anio'])): ?><span style="color:red"><?= e($errores['anio']) ?></span><?php endif; ?>
        </p>
        <p>
            <label>Género
                <select name="genero">
                    <option value="">— Elige un género —</option>
                    <?php foreach (GENEROS as $g): ?>
                        <option value="<?= e($g) ?>" <?= $g === $datos['genero'] ? 'selected' : '' ?>><?= e($g) ?></option>
                    <?php endforeach; ?>
                </select>
            </label>
            <?php if (isset($errores['genero'])): ?><span style="color:red"><?= e($errores['genero']) ?></span><?php endif; ?>
        </p>
        <button>Guardar</button>
    </form>
    <p><a href="index.php">Volver al listado</a></p>
<?php endif; ?>
</body>
</html>