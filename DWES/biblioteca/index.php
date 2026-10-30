<?php
declare(strict_types=1);

/*
 * PREGUNTAS CORTAS
 *
 * 1. En listarLibros() uso query() cuando no hay género porque la SQL es fija y no
 *    lleva ningún dato externo; uso prepare() cuando hay género porque ese valor
 *    viene del usuario y debe viajar separado de la SQL. Si escribiera
 *    "WHERE genero = '$genero'" y alguien enviara genero=' OR '1'='1, la SQL
 *    quedaría WHERE genero = '' OR '1'='1', condición siempre verdadera: devolvería
 *    todos los libros (inyección SQL). Con otros datos podría leer o modificar
 *    tablas enteras.
 *
 * 2. execute() devuelve un booleano: true si la consulta se ha ejecutado bien
 *    (con ERRMODE_EXCEPTION, si falla lanza una excepción en vez de devolver false).
 *    Las filas no las devuelve execute(): quedan en el objeto PDOStatement
 *    ($consulta), y se recogen después con fetch(), fetchAll() o fetchColumn().
 *
 * 3. La segunda vez rowCount() devuelve 0. El UPDATE lleva en el WHERE
 *    "disponible = 1" y el libro ya está prestado (disponible = 0), así que
 *    ninguna fila cumple la condición y no se modifica nada. Por eso accion.php
 *    muestra "No se ha podido cambiar el estado".
 */

require_once __DIR__ . '/funciones.php';

$pdo = conectar();

// El género llega por GET: solo se acepta si es uno de los válidos
$genero = $_GET['genero'] ?? '';
$genero = (is_string($genero) && in_array($genero, GENEROS, true)) ? $genero : null;

$disponibles = contarDisponibles($pdo);
$libros      = listarLibros($pdo, $genero);

// Variables para la plantilla: $disponibles, $libros, $genero
require __DIR__ . '/src/templates/index.tlp.php';