<?php

function dump($var)
{
    echo '<pre>' . print_r($var, 1) . '</pre>';
}

// Inicializa la posicion de Link si no existe la sesion
function iniciarSesionLink()
{
    if (!isset($_SESSION['link_row']) || !isset($_SESSION['link_col'])) {
        $_SESSION['link_row'] = 0;
        $_SESSION['link_col'] = 0;
    }
}

// Modifica las coordenadas de la session segun direccion y limites
function moveLink($direction, $num_rows, $num_columns)
{
    switch ($direction) {
        case 'up':
            if ($_SESSION['link_row'] > 0) {
                $_SESSION['link_row']--;
            }
            break;
        case 'down':
            if ($_SESSION['link_row'] < $num_rows) {
                $_SESSION['link_row']++;
            }
            break;
        case 'left':
            if ($_SESSION['link_col'] > 0) {
                $_SESSION['link_col']--;
            }
            break;
        case 'right':
            if ($_SESSION['link_col'] < $num_columns - 1) {
                $_SESSION['link_col']++;
            }
            break;
    }
}


function getBoardFromCSV(String $rutaCSV)
{
    $stream = fopen($rutaCSV, 'r');
    $tablero = [];

    if ($stream !== false) {
        while (($fila = fgetcsv($stream)) !== false) {
            $tablero[] = array_map('trim', $fila);
        }
        fclose($stream);
    }
    return $tablero;
}

function getBoardMarkup($board_data, $link_row, $link_col)
{
    $output = '<div class = "board-container">';
    foreach ($board_data as $fila) {
        foreach ($fila as $tile_value) {
            $output .= '<div class="tile ' . $tile_value . '-tile"></div>';
        }
    }

    $output .= '<div class="link" style=" left: ' . ($link_col * 16) . 'px; top: ' . ($link_row * 16) . 'px;"></div>';
    $output .= '</div>';
    return $output;
}
