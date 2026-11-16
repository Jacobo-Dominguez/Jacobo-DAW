<?php

/** @var string $flash */
/** @var string $error */
/** @var string $email */
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Iniciar sesion</title>
</head>

<body>
    <h1>Iniciar sesion</h1>

    <?php if ($flash !== ''): ?>
        <p class="aviso"><?= e($flash) ?></p>
    <?php endif; ?>

    <?php if ($error !== ''): ?>
        <p class="error"><?= e($error) ?></p>
    <?php endif; ?>

    <form method="POST">
        <p>
            <label>Email
                <input type="email" name="email" value="<?= e($email) ?>">
            </label>
        </p>

        <p>
            <label>Contraseña
                <input type="password" name="password">
            </label>
        </p>

        <button>Entrar</button>
    </form>

    <p>¿No tienes cuenta? <a href="registro.php">Registrate</a></p>
</body>

</html>