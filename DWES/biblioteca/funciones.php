<?php
declare(strict_types=1);

// Géneros válidos (deben coincidir exactamente con los de la base de datos)
const GENEROS = ['Novela', 'Ensayo', 'Poesía', 'Teatro', 'Cómic'];

/**
 * Escapa un valor para pintarlo en HTML.
 */
function e(string|int|float|null $valor): string
{
    return htmlspecialchars((string) $valor, ENT_QUOTES, 'UTF-8');
}

/**
 * Lee un campo de texto de $_POST: siempre devuelve un string sin espacios sobrantes.
 */
function campoTexto(string $clave): string
{
    $valor = $_POST[$clave] ?? '';
    return is_string($valor) ? trim($valor) : '';
}

// ---------------------------------------------------------------
// Ejercicio 1: conexión
// ---------------------------------------------------------------
function conectar(): PDO
{
    $dsn = 'mysql:host=localhost;dbname=biblioteca;charset=utf8mb4';

    try {
        return new PDO($dsn, 'root', '', [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]);
    } catch (PDOException $e) {
        error_log('Error de conexión: ' . $e->getMessage()); // detalle al log
        http_response_code(500);
        $mensaje = 'No se puede conectar con la base de datos';
        require __DIR__ . '/src/templates/error.tlp.php';
        exit;
    }
}

// ---------------------------------------------------------------
// Ejercicio 2: consultas de un único dato
// ---------------------------------------------------------------
function contarDisponibles(PDO $pdo): int
{
    return (int) $pdo->query('SELECT COUNT(*) FROM libros WHERE disponible = 1')->fetchColumn();
}

function obtenerLibro(PDO $pdo, int $id): array|false
{
    $consulta = $pdo->prepare('SELECT * FROM libros WHERE id = :id');
    $consulta->execute(['id' => $id]);
    return $consulta->fetch();
}

// ---------------------------------------------------------------
// Ejercicio 3: consultas de varios datos
// ---------------------------------------------------------------
function listarLibros(PDO $pdo, ?string $genero = null): array
{
    // Sin género: consulta fija -> query()
    if ($genero === null) {
        return $pdo->query('SELECT * FROM libros ORDER BY titulo')->fetchAll();
    }

    // Con género: lleva una variable -> prepare() + execute()
    $consulta = $pdo->prepare('SELECT * FROM libros WHERE genero = :genero ORDER BY titulo');
    $consulta->execute(['genero' => $genero]);
    return $consulta->fetchAll();
}

// ---------------------------------------------------------------
// Ejercicio 4: inserción
// ---------------------------------------------------------------

/**
 * Valida los datos del formulario de alta. Devuelve un array con un mensaje
 * por cada campo incorrecto (vacío = todo correcto).
 */
function validarLibro(array $datos): array
{
    $errores = [];

    if ($datos['isbn'] === '' || mb_strlen($datos['isbn']) > 17) {
        $errores['isbn'] = 'El ISBN es obligatorio (máximo 17 caracteres)';
    }
    if ($datos['titulo'] === '' || mb_strlen($datos['titulo']) > 150) {
        $errores['titulo'] = 'El título es obligatorio (máximo 150 caracteres)';
    }
    if ($datos['autor'] === '' || mb_strlen($datos['autor']) > 100) {
        $errores['autor'] = 'El autor es obligatorio (máximo 100 caracteres)';
    }

    $anioActual = (int) date('Y');
    $anio = filter_var($datos['anio'], FILTER_VALIDATE_INT, [
        'options' => ['min_range' => 1450, 'max_range' => $anioActual],
    ]);
    if ($anio === false) {
        $errores['anio'] = "El año debe ser un número entre 1450 y $anioActual";
    }

    if (!in_array($datos['genero'], GENEROS, true)) {
        $errores['genero'] = 'Elige uno de los géneros de la lista';
    }

    return $errores;
}

/**
 * Inserta un libro (disponible = 1) y devuelve el id generado.
 */
function insertarLibro(PDO $pdo, array $datos): int
{
    $consulta = $pdo->prepare(
        'INSERT INTO libros (isbn, titulo, autor, anio, genero, disponible)
         VALUES (:isbn, :titulo, :autor, :anio, :genero, 1)'
    );
    $consulta->execute([
        'isbn'   => $datos['isbn'],
        'titulo' => $datos['titulo'],
        'autor'  => $datos['autor'],
        'anio'   => (int) $datos['anio'],
        'genero' => $datos['genero'],
    ]);
    return (int) $pdo->lastInsertId();
}

// ---------------------------------------------------------------
// Ejercicio 5: actualización (prestar / devolver)
// ---------------------------------------------------------------

/**
 * Cambia el estado de un libro. Solo lo cambia si está en el estado contrario,
 * así no se puede prestar un libro ya prestado. Devuelve las filas afectadas.
 */
function cambiarDisponible(PDO $pdo, int $id, int $disponible): int
{
    $estadoContrario = $disponible === 1 ? 0 : 1;

    $consulta = $pdo->prepare(
        'UPDATE libros SET disponible = :nuevo WHERE id = :id AND disponible = :contrario'
    );
    $consulta->execute([
        'nuevo'     => $disponible,
        'id'        => $id,
        'contrario' => $estadoContrario,
    ]);
    return $consulta->rowCount();
}

// ---------------------------------------------------------------
// Ejercicio 6: borrado
// ---------------------------------------------------------------
function borrarLibro(PDO $pdo, int $id): int
{
    $consulta = $pdo->prepare('DELETE FROM libros WHERE id = :id');
    $consulta->execute(['id' => $id]);
    return $consulta->rowCount();
}