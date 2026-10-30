<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

include(__DIR__ . '/src/functions.php');

$board = getBoardFromCSV(__DIR__ . '/src/board_data/board1.csv');

$num_rows = count($board);
$num_columns = count($board[0]);

// 1. Iniciamos la sesion
session_start();

// 2. Asegurar que las variables de sesión existan
iniciarSesionLink();

// 3. Detectar si se ha enviado un movimiento mediante el panel de control (POST)
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['direction'])) {
    moveLink($_POST['direction'], $num_rows, $num_columns);
    header("Location: index.php");
    exit;
}

// 4. Asignar las coordenadas actuales desde la sesión 
$link_row = $_SESSION['link_row'];
$link_col = $_SESSION['link_col'];


// $link_row = isset($_GET['row']) ? (int) $_GET['row'] : 0;
// $link_col = isset($_GET['col']) ? (int) $_GET['col'] : 0;

// $link_row = max(0, min($num_rows - 1, $link_row));
// $link_col = max(0, min($num_columns - 1, $link_col));

$board_markup = getBoardMarkup($board, $link_row, $link_col);

include(__DIR__ . '/templates/index.tpl.php');
