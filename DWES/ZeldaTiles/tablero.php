<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Tablero Zelda Tiles</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>

    <h1>Juego Zelda - Tablero de Tiles</h1>

    <?php
    // 1º HITO: Array bidimensional en PHP que representa el escenario
    $tablero = [
        ['muro', 'muro',   'muro',   'muro',   'muro',   'muro'],
        ['muro', 'hierba', 'hierba', 'agua',   'agua',   'muro'],
        ['muro', 'hierba', 'arbusto','hierba', 'agua',   'muro'],
        ['muro', 'hierba', 'hierba', 'arbusto','hierba', 'muro'],
        ['muro', 'muro',   'muro',   'muro',   'muro',   'muro']
    ];
    ?>

    <!-- 1º y 2º HITO: Generar la rejilla HTML recorriendo el array bidimensional -->
    <div class="tablero">
        <?php
        // Recorremos las filas del tablero
        foreach ($tablero as $fila) {
            // Recorremos las casillas de cada fila
            foreach ($fila as $casilla) {
                // Imprimimos el div con la clase CSS correspondiente (.tile-hierba, .tile-agua, etc.)
                echo "<div class='tile tile-" . $casilla . "'></div>";
            }
        }
        ?>
    </div>

</body>
</html>
