<?php

declare(strict_types=1);

/**
 * 1. Conexión a la base de datos
 * DSN con charset=utf8mb4 y base de datos biblioteca.
 * Opciones: ERRMODE_EXCEPTION, FETCH_ASSOC por defecto y EMULATE_PREPARES a false.
 */
function conectar(): PDO
{
    $host = 'localhost';
    $db   = 'biblioteca';
    $user = 'root';
    $pass = '';
    $charset = 'utf8mb4';

    $dsn = "mysql:host=$host;dbname=$db;charset=$charset";
    $opciones = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ];

    try {
        return new PDO($dsn, $user, $pass, $opciones);
    } catch (PDOException $e) {
        // Mensaje genérico según enunciado (sin detalles técnicos)
        exit('No se puede conectar con la base de datos');
    }
}

/**
 * 2. Consultas de un único dato
 * Devuelve cuántos libros tienen disponible = 1.
 * Consulta fija: usa query() y fetchColumn().
 */
function contarDisponibles(PDO $pdo): int
{
    $stmt = $pdo->query('SELECT COUNT(*) FROM libros WHERE disponible = 1');
    return (int) $stmt->fetchColumn();
}

/**
 * Devuelve la fila de un libro o false si no existe.
 * Lleva variable: usa prepare(), execute() y fetch().
 */
function obtenerLibro(PDO $pdo, int $id): array|false
{
    $stmt = $pdo->prepare('SELECT * FROM libros WHERE id = :id');
    $stmt->execute([':id' => $id]);
    return $stmt->fetch();
}

/**
 * 3. Consultas de varios datos
 * - Sin género: devuelve todos los libros ordenados por título (query fija).
 * - Con género: devuelve solo los de ese género (prepare + execute).
 * En ambos casos devuelve fetchAll().
 */
function listarLibros(PDO $pdo, ?string $genero = null): array
{
    if ($genero === null || $genero === '' || $genero === 'todos') {
        $stmt = $pdo->query('SELECT * FROM libros ORDER BY titulo ASC');
        return $stmt->fetchAll();
    }

    $stmt = $pdo->prepare('SELECT * FROM libros WHERE genero = :genero ORDER BY titulo ASC');
    $stmt->execute([':genero' => $genero]);
    return $stmt->fetchAll();
}

/**
 * 4. Inserción
 * Hace el INSERT con disponible = 1 y devuelve el id generado con lastInsertId().
 */
function insertarLibro(PDO $pdo, array $datos): int
{
    $sql = 'INSERT INTO libros (isbn, titulo, autor, anio, genero, disponible) 
            VALUES (:isbn, :titulo, :autor, :anio, :genero, 1)';

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':isbn'   => $datos['isbn'],
        ':titulo' => $datos['titulo'],
        ':autor'  => $datos['autor'],
        ':anio'   => $datos['anio'],
        ':genero' => $datos['genero'],
    ]);

    return (int) $pdo->lastInsertId();
}

/**
 * 5. Actualización
 * Devuelve las filas afectadas (rowCount()).
 * En el WHERE se incluye el id y el estado contrario al nuevo para garantizar
 * que no se pueda prestar un libro ya prestado, ni devolver uno no prestado.
 */
function cambiarDisponible(PDO $pdo, int $id, int $disponible): int
{
    // Si queremos poner disponible = 0 (prestar), debe estar antes en 1
    // Si queremos poner disponible = 1 (devolver), debe estar antes en 0
    $estadoAnterior = ($disponible === 1) ? 0 : 1;

    $sql = 'UPDATE libros 
            SET disponible = :disponible 
            WHERE id = :id AND disponible = :estadoAnterior';

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':disponible'     => $disponible,
        ':id'             => $id,
        ':estadoAnterior' => $estadoAnterior,
    ]);

    return $stmt->rowCount();
}

/**
 * 6. Borrado
 * Hace el DELETE por id y devuelve el número de filas afectadas (rowCount()).
 */
function borrarLibro(PDO $pdo, int $id): int
{
    $stmt = $pdo->prepare('DELETE FROM libros WHERE id = :id');
    $stmt->execute([':id' => $id]);
    return $stmt->rowCount();
}
