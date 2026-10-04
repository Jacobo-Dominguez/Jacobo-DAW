<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

include(__DIR__.'/src/functions.php');


$board = getBoardFromCSV(__DIR__.'/src/board_data/board1.csv');

$num_rows = count($board);
$num_columns = count($board[0]);

$link_row = isset($_GET['row']) ? (int) $_GET['row'] : 0;
$link_col = isset($_GET['col']) ? (int) $_GET['col'] : 0;

// Validar que no se salga de los límites del tablero si se modifica la URL manualmente
$link_row = max(0, min($num_rows - 1, $link_row));
$link_col = max(0, min($num_columns - 1, $link_col));

$board_markup = getBoardMarkup($board, $link_row, $link_col);

include(__DIR__.'/templates/index.tpl.php');

?>