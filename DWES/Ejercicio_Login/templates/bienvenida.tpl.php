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
    <title>Bienvenida</title>
</head>

<body>
    <h1>Bienvenido/a, <?= e($nombre) ?></h1>
    <p><a href="logout.php">Cerrar sesion</a></p>
</body>

</html>