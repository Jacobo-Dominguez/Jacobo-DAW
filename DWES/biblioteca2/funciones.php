<?php

declare(strict_types=1);

function e(string|int|float|null $texto): string {
    return htmlspecialchars((string) ($texto ?? ''), ENT_QUOTES, 'UTF-8');
}

function conectar(): PDO
{
    $dsn = 'mysql:host=localhost; dbname=biblioteca; charset=utf8mb4';
    try {
        return new PDO($dsn, 'root', '', [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]);
    } catch (PDOException $e) {
        error_log('Fallo de conexion: ' . $e->getMessage());
        http_response_code(500);
        exit('No se pudo conectar a la base de datos');
    }
}

function contarDisponibles(PDO $pdo): int {
    return (int) $pdo->query('SELECT COUNT (*) FROM libros WHERE disponible = 1'); 
}

function obtenerLibro(PDO $pdo, int $id): array|false{
    $consulta = $pdo->prepare('SELECT * FROM libros WHERE id = :id');
    $consulta->execute(['id'=> $id]);
    return $consulta->fetch(); 
}