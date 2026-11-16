<?php

// ini_set('display_errors',1);
// ini_set('display_startup_errors',1);
// error_reporting(E_ALL);

declare(strict_types=1);

function conexion(): PDO{
    static $pdo = null; //* se conserva entre llamadas: una sola conexion por peticion

    if($pdo===null){
        $pdo = new PDO(
            'mysql:host=localhost;dbname=login_dwes;charset=utf8mb4',
            'login_dwes',
            'Login2026.',
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]
        );
    }
    return $pdo;
}