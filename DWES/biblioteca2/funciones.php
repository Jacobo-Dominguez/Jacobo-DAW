<?php

declare(strict_types=1);

function e(string|int|float|null $texto): string
{
    return htmlspecialchars((string) ($texto ?? ''), ENT_QUOTES, 'UTF-8');
}

// Devuelve la conexion PDO a la base de datos biblioteca
function conectar(): PDO
{
    $dsn = 'mysql:host=localhost;dbname=biblioteca;charset=utf8mb4';
    try {
        return new PDO($dsn, 'root', '', [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
    } catch (PDOException $e) {
        error_log('Fallo de conexion: ' . $e->getMessage());
        http_response_code(500);
        exit('No se pudo conectar a la base de datos');
    }
}

// Cuenta los lirbos que estan en la estanteria (disponible = 1)
function contarDisponibles(PDO $pdo): int
{
    return (int) $pdo->query('SELECT COUNT(*) FROM libros WHERE disponible = 1')->fetchColumn();
}

// Devuelve la fila de un libro, o false si no existe
function obtenerLibro(PDO $pdo, int $id): array|false
{
    $consulta = $pdo->prepare('SELECT * FROM libros WHERE id = :id');
    $consulta->execute(['id' => $id]);
    return $consulta->fetch();
}

// Devuelve los libros ordenados por titulo: si se indica género, solo los de ese género
function listarLibros(PDO $pdo, ?string $genero = null): array
{
    // Sin filtro: la SQL es fija no hay datos externos
    if ($genero === null || $genero === '') {
        return $pdo->query('SELECT * from libros ORDER BY titulo')->fetchAll();
    }

    // Con filtro: el género es un dato variable, va como parámetro
    $consulta = $pdo->prepare('SELECT * from libros WHERE genero = :genero ORDER BY titulo');
    $consulta->execute(['genero' => $genero]);
    return $consulta->fetchAll();
}