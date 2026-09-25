<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

include(__DIR__ . '/src/functions.php');

$coches = obtenerCoches();

?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Listado de coches</title>
    <link rel="stylesheet" href="https://cdn.simplecss.org/simple.min.css">
</head>

<body>
    <header>
        <h1>Listado de coches</h1>
        <p>Todos los coches disponibles</p>
    </header>
    <main>
        <table>
            <thead>
                <tr>
                    <th>Imagen</th>
                    <th>Marca</th>
                    <th>Modelo</th>
                    <th>Color</th>
                    <th>Matrícula</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($coches as $coche): ?>
                    <?php
                    // Imagen por defecto si no existe o está vacía
                    if (empty($coche['imagen']) ||!file_exists(__DIR__ . '/img/coches/' . $coche['imagen'])) {
                         $imagen = 'img/coches/coche-default.jpg';
                    } else {
                         $imagen = 'img/coches/' . $coche['imagen'];
                    }
                    ?>
                    <tr>
                        <td>
                            <img
                                src="<?= htmlspecialchars($imagen) ?>"
                                alt="<?= htmlspecialchars($coche['marca'] . ' ' . $coche['modelo']) ?>"
                                width="150">
                        </td>
                        <td>
                            <?= htmlspecialchars($coche['marca']) ?>
                        </td>
                        <td>
                            <?= htmlspecialchars($coche['modelo']) ?>
                        </td>
                        <td>
                            <?= htmlspecialchars($coche['color']) ?>
                        </td>
                        <td>
                            <?= htmlspecialchars($coche['matricula']) ?>
                        </td>
                        </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </main>
</body>
</html>