# Guía para construir la práctica de biblioteca desde cero

La idea es montar la aplicación por partes pequeñas. Primero hacemos que PHP se conecte a MySQL y muestre datos; después añadimos formularios y acciones. No intentes memorizar cada línea: aprende qué datos entran, qué consulta se ejecuta y qué resultado vuelve.

## 1. Entiende qué tiene que hacer la aplicación

Antes de programar, convierte el enunciado en una lista de páginas y acciones:

| Página/acción | Entrada | Trabajo | Resultado |
|---|---|---|---|
| Listado (`index.php`) | Filtro opcional `genero` por GET | Cuenta disponibles y busca libros | Tabla con enlaces y botones |
| Ficha (`ficha.php`) | `id` por GET | Busca un libro | Datos del libro o error 404 |
| Alta (`nuevo.php`) | Campos del formulario por POST | Valida e inserta | Confirmación o errores |
| Prestar/devolver (`accion.php`) | Acción e `id` por POST | Cambia `disponible` | Mensaje de resultado |
| Borrar (`accion.php`) | Acción e `id` por POST | Elimina el libro | Confirmación o error si tiene préstamos |

Haz también una lista de reglas: campos obligatorios, longitudes máximas, intervalo del año, géneros válidos, ISBN único y libros con préstamos que no se pueden borrar. Esto te sirve de checklist al terminar.

## 2. Mira el modelo de datos

La base de datos de esta práctica tiene dos tablas importantes:

- `libros`: los datos del libro y su disponibilidad.
- `prestamos`: préstamos asociados a un libro mediante `libro_id`.

La clave foránea de `prestamos.libro_id` impide borrar un libro que tenga préstamos. La columna `isbn` es única, así que MySQL rechazará dos libros con el mismo ISBN.

Importa `data/biblioteca.sql` en MySQL antes de probar la aplicación. El script crea la base de datos `biblioteca`, sus tablas y algunos datos de ejemplo. **Atención:** el script empieza borrando la base de datos con ese nombre; no lo ejecutes sobre una base que quieras conservar.

## 3. Prepara la estructura

Una estructura sencilla separa la lógica de las consultas del HTML:

```text
biblioteca/
├── funciones.php       # conexión y consultas PDO
├── index.php           # prepara datos para el listado
├── ficha.php           # prepara datos para la ficha
├── nuevo.php           # procesa el formulario de alta
├── accion.php          # prestar, devolver y borrar
└── templates/          # HTML que muestra los datos
```

En cada página que use las funciones, carga el archivo común una vez:

```php
require_once __DIR__ . '/funciones.php';
```

`__DIR__` hace que la ruta se calcule desde la carpeta del propio archivo.

## 4. Conecta PHP con PDO

Empieza con una función que cree la conexión. Comprueba que el nombre de la base de datos, usuario y contraseña coinciden con tu MySQL.

```php
function conectar(): PDO
{
    $dsn = 'mysql:host=localhost;dbname=biblioteca;charset=utf8mb4';
    return new PDO($dsn, 'root', '', [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
}
```

`ERRMODE_EXCEPTION` hace que los errores SQL se puedan capturar con `try/catch`. `FETCH_ASSOC` devuelve cada fila como un array asociativo, por ejemplo `$libro['titulo']`.

## 5. Escribe y prueba las consultas

Haz una función cada vez. Ejecuta la consulta y comprueba qué devuelve antes de seguir.

```php
function contarDisponibles(PDO $pdo): int
{
    return (int) $pdo
        ->query('SELECT COUNT(*) FROM libros WHERE disponible = 1')
        ->fetchColumn();
}
```

Consulta con un valor variable: usa `prepare()` y `execute()`. No pegues directamente el valor recibido en el texto SQL.

```php
function obtenerLibro(PDO $pdo, int $id): array|false
{
    $consulta = $pdo->prepare('SELECT * FROM libros WHERE id = :id');
    $consulta->execute(['id' => $id]);
    return $consulta->fetch();
}
```

Para listar todos los libros, la consulta no necesita parámetros y devuelve varias filas con `fetchAll()`. Para filtrar por género, prepara la consulta con `WHERE genero = :genero` y pasa el género a `execute()`.

## 6. Construye el listado (GET)

La página de listado suele seguir siempre este patrón:

1. Leer los parámetros de `$_GET`.
2. Comprobar que tienen el tipo y los valores esperados.
3. Llamar a las funciones de base de datos.
4. Incluir la plantilla que dibuja el HTML.

Un filtro puede llegar vacío, con un texto inventado o incluso como array. Comprueba que sea una cadena y que esté en la lista permitida antes de usarlo. Si no es válido, muestra todos los libros.

## 7. Muestra los datos de forma segura

Al imprimir texto procedente de la base de datos o de un formulario, escápalo para HTML. Una función común sirve para no repetir la llamada:

```php
function e(string|int|float|null $valor): string
{
    return htmlspecialchars((string) $valor, ENT_QUOTES, 'UTF-8');
}
```

En la plantilla se usa así: `<?= e($libro['titulo']) ?>`. Recuerda escapar también los valores dentro de los atributos HTML, como `value="..."`.

## 8. Añade la ficha del libro

Lee el `id` desde `$_GET`, valídalo como entero y solo entonces busca el libro. Si el identificador no es válido o la búsqueda no encuentra una fila, responde con código 404 y muestra “Libro no encontrado”.

## 9. Procesa el alta (POST)

El formulario y su procesamiento pueden estar en `nuevo.php`:

1. Prepara valores vacíos para la primera visita.
2. Si el método es POST, recoge los campos como cadenas y aplica `trim()`.
3. Valida cada regla del enunciado y guarda mensajes en `$errores`.
4. Si no hay errores, inserta con una consulta preparada.
5. Si MySQL informa de ISBN duplicado, muestra el error junto al ISBN.
6. Incluye la plantilla: esta presenta el formulario, los errores o la confirmación.

Valida siempre en el servidor, aunque uses `required`, `maxlength` o `type="number"` en HTML: el navegador no es una barrera de seguridad. Para el año, `FILTER_VALIDATE_INT` puede comprobar que sea entero y esté entre 1450 y el año actual. Para género, usa `in_array($valor, $generos, true)`.

La consulta de inserción debe tener parámetros:

```php
$consulta = $pdo->prepare(
    'INSERT INTO libros (isbn, titulo, autor, anio, genero, disponible)
     VALUES (:isbn, :titulo, :autor, :anio, :genero, 1)'
);
$consulta->execute([
    'isbn' => $datos['isbn'],
    'titulo' => $datos['titulo'],
    'autor' => $datos['autor'],
    'anio' => (int) $datos['anio'],
    'genero' => $datos['genero'],
]);
```

## 10. Presta y devuelve

El formulario del listado envía `id` y `accion` por POST. Al prestar se guarda `disponible = 0`; al devolver, `disponible = 1`. Antes de actualizar, valida el `id` y comprueba que la acción sea una de las permitidas.

La consulta debe cambiar el estado solo si todavía está en el estado contrario. Así evitas prestar dos veces el mismo libro:

```sql
UPDATE libros
SET disponible = :nuevo
WHERE id = :id AND disponible = :estado_anterior
```

`rowCount()` indica si se modificó alguna fila. Si devuelve cero, el libro no existe o ya estaba en ese estado.

## 11. Borra y trata los errores previstos

El borrado también se hace por POST y con una consulta preparada. Si `rowCount()` es cero, no existía el libro. Si MySQL devuelve el error de clave foránea 1451, hay préstamos asociados y no se puede borrar. Captura ese error concreto; vuelve a lanzar cualquier otro error para no ocultar fallos distintos.

De forma parecida, el error MySQL 1062 al insertar indica que se ha repetido un valor único, en este caso el ISBN.

## 12. Cómo practicar para el examen

Practica sin mirar el código en este orden. Al atascarte, consulta solo la sección correspondiente y vuelve a intentarlo:

1. Crear conexión PDO y mostrar un `COUNT(*)`.
2. Listar todos los libros ordenados por título.
3. Añadir el filtro de género por GET.
4. Mostrar una ficha usando un id validado.
5. Crear un formulario que conserve los valores incorrectos y muestre errores.
6. Insertar el libro con parámetros y tratar el ISBN duplicado.
7. Añadir prestar/devolver y comprobar el estado anterior.
8. Añadir el borrado y tratar la clave foránea.

Al final prueba estos casos: filtro válido e inválido; ficha existente e inexistente; formulario vacío; año fuera del intervalo; género inventado; ISBN duplicado; prestar un libro disponible; intentar prestar uno ya prestado; borrar un libro con préstamos; borrar un id inexistente.

## 13. Errores típicos que conviene revisar

- Olvidar `require_once` o escribir mal el nombre de una plantilla.
- Usar `query()` con datos variables en vez de `prepare()` y `execute()`.
- Confiar en la validación del navegador y no validar en PHP.
- Imprimir datos sin `htmlspecialchars()`.
- No comprobar si un dato de `$_GET` o `$_POST` es una cadena antes de usar funciones de texto.
- Confundir `fetch()` (una fila) con `fetchAll()` (varias filas).
- Olvidar que prestar significa disponible `0` y devolver disponible `1`.
- Capturar cualquier `PDOException` y ocultar errores que no sabes tratar.
- No conservar los datos del formulario si hay errores.

## Mapa de esta versión

- `funciones.php`: conexión, escape HTML y consultas. Empieza repasando `conectar()`, luego las funciones `SELECT`, y después `INSERT`, `UPDATE` y `DELETE`.
- `index.php` y `templates/index.tpl.php`: listado y filtro.
- `ficha.php` y `templates/ficha.tpl.php`: búsqueda y detalle.
- `nuevo.php` y `templates/nuevo.tpl.php`: recogida, validación e inserción.
- `accion.php` y `templates/accion.tpl.php`: prestar, devolver, borrar y mensajes.
