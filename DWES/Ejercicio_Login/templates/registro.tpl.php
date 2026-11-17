<?php

/** @var string $flash */
/** @var string $error */
/** @var string $nombre */
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registro</title>
</head>
<body>
    <h1>Registro</h1>
    <form method="POST">
        <p>
            <label>Nombre <input name="nombre" value="<?= e($nombre) ?> "></label>
            <?php if (isset($errores['nombre'])): ?>
                <p class="error"><?= e($errores['nombre']) ?>
            </p><?php endif; ?>
        </p>

        <p>
            <label>Email <input type="email" name="email" value="<?= e($email) ?> "></label>
            <?php if (isset($errores['email'])): ?>
                <p class="error"><?= e($errores['email']) ?>
            </p><?php endif; ?>
        </p>

        <p>
            <label>Contraseña <input type="password" name="password"></label>
            <?php if (isset($errores['password'])): ?>
                <p class="error"><?= e($errores['password']) ?>
            </p><?php endif; ?>
        </p>

        <p>
            <label>Repetir la contraseña <input type="password" name="password2"></label>
            <?php if (isset($errores['password2'])): ?>
                <p class="error"><?= e($errores['password2']) ?>
            </p><?php endif; ?>
        </p>
        <button>Registrate</button>
    </form>
    <p>¿Ya tienes cuenta? <a href="login.php">Inicia Sesion</a></p>
</body>
</html>