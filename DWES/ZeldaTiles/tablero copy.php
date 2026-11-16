<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tablero Zelda Tiles</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>

    <h1>Juego Zelda - Tablero de Tiles</h1>

    <?php
    // Tablero de 32 x 32
    $tablero = [];

    for ($fila = 0; $fila < 32; $fila++) {
        $tablero[$fila] = [];

        for ($columna = 0; $columna < 32; $columna++) {

            // Los bordes serán muros
            if (
                $fila == 0 ||
                $fila == 31 ||
                $columna == 0 ||
                $columna == 31
            ) {
                $tablero[$fila][$columna] = 'muro';
            } else {
                // El interior será hierba
                $tablero[$fila][$columna] = 'hierba';
            }
        }
    }

    // Algunos elementos del escenario
    $tablero[5][5] = 'agua';
    $tablero[5][6] = 'agua';
    $tablero[6][5] = 'agua';
    $tablero[6][6] = 'agua';

    $tablero[10][10] = 'arbusto';
    $tablero[10][11] = 'arbusto';
    $tablero[11][10] = 'arbusto';
    ?>

    <div class="tablero">
        <?php
        foreach ($tablero as $fila) {
            foreach ($fila as $casilla) {
                echo "<div class='tile tile-$casilla'></div>";
            }
        }
        ?>
    </div>

</body>
</html>
