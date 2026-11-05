# Guía de estudio: Biblioteca (biblioteca2)

Esta guía acompaña al proyecto de esta carpeta. El objetivo es que puedas reconstruir una práctica parecida durante un examen, entendiendo el recorrido de cada dato y no memorizando archivos enteros.

## 1. Traduce el enunciado a tareas

Antes de escribir código, apunta qué páginas y operaciones necesitas:

| Archivo | Recibe | Hace | Muestra |
|---|---|---|---|
| `index.php` | `genero` por GET, opcional | Cuenta disponibles y pide libros | `templates/index.tpl.php` |
| `ficha.php` | `id` por GET | Busca un libro | `templates/ficha.tpl.php` |
| `nuevo.php` | Campos por POST | Recoge, valida e inserta un libro | `templates/nuevo.tlp.php` |
| `accion.php` | `accion` e `id` por POST | Presta, devuelve o borra | `templates/accion.tpl.php` |
| `funciones.php` | PDO y parámetros | Conecta y realiza consultas | No genera páginas |

Apunta también las reglas de validación: ISBN obligatorio y hasta 17 caracteres; título obligatorio y hasta 150; autor obligatorio y hasta 100; año entero entre 1450 y el año actual; género de la lista. El ISBN no puede repetirse. No se puede borrar un libro que tenga préstamos.

## 2. Comprende las tablas

Importa `data/biblioteca.sql` en MySQL. El script crea `biblioteca`, la tabla `libros`, la tabla `prestamos` y datos de ejemplo. La relación `prestamos.libro_id` referencia `libros.id`; por eso MySQL impide borrar un libro prestado. `libros.isbn` es único.

**Cuidado:** el SQL incluye `DROP DATABASE IF EXISTS biblioteca`. Si ejecutas el script, se elimina la base `biblioteca` que ya hubiera y se crea de nuevo.

## 3. El patrón de cada página

Las páginas principales tienen una estructura común:

```php
<?php
require_once __DIR__ . '/funciones.php';

$pdo = conectar();
// Leer entrada, validar y pedir datos a las funciones.
require __DIR__ . '/templates/plantilla.tpl.php';
```

La página PHP prepara los datos; la plantilla contiene el HTML y los muestra. `__DIR__` construye una ruta a partir de la carpeta actual. `require_once` carga `funciones.php` una sola vez.

## 4. Conexión PDO y consultas (`funciones.php`)

Empieza por `conectar()`. El DSN indica el servidor, la base de datos y la codificación. PDO está configurado para lanzar excepciones ante errores y devolver filas asociativas.

Después aprende las consultas por tipo:

- `contarDisponibles($pdo)`: un valor escalar con `COUNT(*)`; por eso usa `fetchColumn()`.
- `obtenerLibro($pdo, $id)`: cero o una fila; usa `prepare()`, `execute()` y `fetch()`.
- `listarLibros($pdo, $genero)`: varias filas; usa `fetchAll()`. Sin género ejecuta una consulta fija; con género pasa el valor como parámetro.
- `insertarLibro($pdo, $datos)`: inserta mediante parámetros y devuelve el id generado.
- `cambiarDisponible($pdo, $id, $disponible)`: actualiza si el estado actual es el contrario al nuevo; devuelve filas modificadas.
- `borrarLibro($pdo, $id)`: elimina con parámetro y devuelve filas eliminadas.

Regla importante: si una consulta contiene un dato que viene de GET, POST o una variable, utiliza `prepare()` y `execute()`. No formes SQL concatenando esos valores.

La función `e()` escapa valores para mostrarlos en HTML. En las plantillas, úsala también en atributos como `value` y en los enlaces.

## 5. Listado y filtro (`index.php`)

Sigue el código de arriba abajo:

1. Carga `funciones.php` y conecta con la base de datos.
2. Define los géneros válidos.
3. Lee `$_GET['genero']`. El operador `??` da un valor alternativo si no existe.
4. Comprueba que sea una cadena y pertenezca a la lista con `in_array(..., true)`.
5. Cuenta los disponibles y llama a `listarLibros()`.
6. Incluye la plantilla del listado.

En `templates/index.tpl.php`, el `foreach` crea una fila por libro. Cada botón envía un formulario POST a `accion.php` con el id y la acción correspondiente. La disponibilidad `1` significa disponible; `0`, prestado.

## 6. Ficha (`ficha.php`)

El id llega por GET. `filter_var(..., FILTER_VALIDATE_INT)` comprueba que sea entero. Si no es válido, no se consulta la base de datos. `obtenerLibro()` devuelve una fila o `false`; en ese último caso se pone el código HTTP 404. La plantilla decide si muestra los datos o “Libro no encontrado”.

## 7. Alta y validación (`nuevo.php`)

El alta es el flujo más largo. Divídelo en etapas:

1. Define `$datos` con cadenas vacías para que el formulario funcione en su primera carga.
2. Define `$errores` vacío y `$nuevoId = null`.
3. Solo procesa campos si `$_SERVER['REQUEST_METHOD']` vale `POST`.
4. Recorre los nombres de `$datos`; acepta solo cadenas, aplica `trim()` y guarda el resultado.
5. Comprueba cada regla y añade un mensaje a `$errores` con el nombre del campo como clave.
6. Si `$errores` está vacío, llama a `insertarLibro()`.
7. Captura el error MySQL 1062 para informar de ISBN repetido. Otros errores se vuelven a lanzar.
8. Si hay errores, devuelve el estado HTTP 422 y vuelve a mostrar el formulario.

`templates/nuevo.tlp.php` presenta los valores que se habían escrito y los mensajes de error. El nombre actual lleva `.tlp.php` (con la `l` antes de la `p`); asegúrate de que el `require` y el nombre del archivo coinciden.

El año se valida con `FILTER_VALIDATE_INT` y las opciones `min_range` y `max_range`. Para el género, se comprueba que el valor recibido esté en el array permitido. No basta con las restricciones HTML: alguien puede enviar el POST sin usar el formulario del navegador.

## 8. Prestar, devolver y borrar (`accion.php`)

Las acciones modifican datos, por eso deben llegar por POST. El código:

1. Rechaza cualquier petición que no sea POST con HTTP 405.
2. Lee `accion` e `id` y valida el id como entero.
3. Para `prestar`, llama a `cambiarDisponible($pdo, $id, 0)`.
4. Para `devolver`, llama a `cambiarDisponible($pdo, $id, 1)`.
5. Para `borrar`, llama a `borrarLibro()`.
6. Si borrar provoca el error de clave foránea 1451, muestra el mensaje de que existen préstamos y responde HTTP 409.
7. Para cualquier otra acción, responde HTTP 400.

`rowCount()` permite distinguir si el cambio o el borrado afectó una fila. En `cambiarDisponible()`, la condición SQL comprueba el estado anterior: no permite prestar un libro ya prestado ni devolver uno que ya estaba disponible.

## 9. Practica desde cero en este orden

Intenta escribir cada paso sin copiar el archivo completo. Después compara con el proyecto y corrige lo que no entiendas:

1. Crear `conectar()` y probar un `SELECT COUNT(*)`.
2. Listar libros ordenados con `fetchAll()`.
3. Añadir el filtro de género con GET y una consulta preparada.
4. Hacer una ficha con id validado.
5. Crear el formulario de alta y volver a mostrar los datos enviados.
6. Validar cada campo y mostrar errores junto al campo correspondiente.
7. Insertar el libro y tratar ISBN duplicado.
8. Añadir prestar y devolver usando POST.
9. Añadir borrado y tratar el error 1451.

Cuando termines, prueba: género válido y género inventado; id no numérico e id inexistente; campos vacíos; año no entero y año fuera de rango; género no permitido; ISBN duplicado; prestar uno ya prestado; devolver uno disponible; borrar un libro con préstamos; borrar un id inexistente.

## 10. Cosas que suelen fallar

- Olvidar `htmlspecialchars()` al imprimir información. Aquí se centraliza en `e()`.
- Usar `query()` cuando la consulta incluye una entrada variable. Usa consultas preparadas.
- No comprobar que `$_GET` o `$_POST` contiene una cadena antes de pasarla a funciones de texto.
- Confundir `fetch()` (una fila) con `fetchAll()` (todas las filas).
- Tratar como éxito una consulta que modificó cero filas.
- Capturar todos los errores PDO como si fueran ISBN duplicado o préstamo asociado. Trata solo el código previsto y relanza el resto.
- Cambiar la ruta o el nombre de una plantilla en un sitio y olvidarlo en el otro.

## Guía rápida de navegación por el proyecto

1. Lee `funciones.php` en este orden: conexión, consultas SELECT, INSERT, UPDATE y DELETE.
2. Sigue `index.php` y luego su plantilla para entender cómo PHP entrega datos al HTML.
3. Sigue `ficha.php` y su plantilla para ver la validación del id.
4. Estudia `nuevo.php` por bloques: recoger, validar, insertar, incluir plantilla.
5. Termina con `accion.php`, que concentra las acciones y los errores de base de datos.
