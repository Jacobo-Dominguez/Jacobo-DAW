<?php

/* 
reservar.php (POST): formulario de reserva, que se muestra y se procesa en el mismo script,
con estos campos:

Campo                       Control                     Reglas
----------------------------------------------------------------------------------------------------------------------------
Nombre                      texto                       Obligatorio, 2–60 caracteres, admite tildes y ñ
Email                       email                       Email válido
Pista                       select                      Una de: Pádel 1, Pádel 2, Tenis, Baloncesto
Fecha                       date                        Fecha válida, a partir de hoy y como máximo dentro de 14 días
Hora                        radio                       Una franja entre las 16:00 y las 21:00, en punto
Material                    checkbox múltiple           Opcional. Solo valores de la lista: raquetas, balón, petos
Normas                      casilla suelta              Obligatorio aceptarlas

*/

// Establece la zona horaria utilizada para calcular las fechas.
date_default_timezone_set('Europe/Madrid');

$fichero = __DIR__ . '/datos/reservas.csv';

// Listas de valores permitidos para evitar datos no válidos.
$pistas = ['Pádel 1', 'Pádel 2', 'Tenis', 'Baloncesto'];
$horas = ['16:00', '17:00', '18:00', '19:00', '20:00', '21:00'];
$materiales = ['raquetas', 'balón', 'petos'];

function e($texto){
    return htmlspecialchars((string)$texto, ENT_QUOTES, 'UTF-8');
}

$errores = [];
$nombre = $email = $pista = $fecha = $hora = '';
$material = [];
$normas = false;

// Recoge los datos enviados y comprueba que sean cadenas de texto.
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nombre = is_string($_POST['nombre'] ?? null) ? trim($_POST['nombre']) : '';
    $email = is_string($_POST['email'] ?? null) ? trim($_POST['email']) : '';
    $pista = is_string($_POST['pista'] ?? null) ? $_POST['pista'] : '';
    $fecha = is_string($_POST['fecha'] ?? null) ? $_POST['fecha'] : '';
    $hora = is_string($_POST['hora'] ?? null) ? $_POST['hora'] : '';
    $normas = ($_POST['normas'] ?? '') === '1';

    // Así se cuentan correctamente las tildes y la ñ.
    preg_match_all('/./us', $nombre, $letras);
    $longitud = count($letras[0]);

    // Comprueba que el nombre tenga entre 2 y 60 caracteres.
    if ($longitud < 2 || $longitud > 60 || !preg_match("/^[\\p{L}][\\p{L} '\\x{2019}-]*$/u", $nombre)) {
        $errores[] = 'El nombre debe tener entre 2 y 60 caracteres y contener letras válidas.';
    }

    // Comprueba que el correo electrónico tenga un formato válido.
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errores[] = 'Introduce un email válido.';
    }

    // Comprueba que la pista seleccionada esté en la lista permitida.
    if (!in_array($pista, $pistas, true)) {
        $errores[] = 'Selecciona una pista válida.';
    }

    // Convierte la fecha recibida en un objeto de fecha.
    $d = DateTimeImmutable::createFromFormat('!Y-m-d', $fecha);
    $erroresFecha = DateTimeImmutable::getLastErrors();
    $fechaValida = $d && $d->format('Y-m-d') === $fecha &&
        ($erroresFecha === false ||
            ($erroresFecha['warning_count'] === 0 && $erroresFecha['error_count'] === 0));

    // Rechaza fechas inválidas, anteriores a hoy o posteriores a 14 días.
    if (!$fechaValida || $d < new DateTimeImmutable('today') || $d > (new DateTimeImmutable('today'))->modify('+14 days')) {
        $errores[] = 'La fecha debe estar entre hoy y los próximos 14 días.';
    }

    // Comprueba que la hora elegida sea una de las franjas permitidas.
    if (!in_array($hora, $horas, true)) {
        $errores[] = 'Selecciona una hora válida.';
    }

    // Recoge el material seleccionado.
    $recibido = $_POST['material'] ?? [];

    // Comprueba que el material recibido sea realmente una lista.
    if (!is_array($recibido)) {
        $errores[] = 'El material no es válido.';
        $recibido = [];
    }

    // Comprueba cada elemento del material recibido.
    foreach ($recibido as $m) {
        if (!is_string($m) || !in_array($m, $materiales, true)) {
            $errores[] = 'El material seleccionado no es válido.';
            break;
        }
        if (!in_array($m, $material, true)) {
            $material[] = $m;
        }
    }

    if (!$normas) {
        $errores[] = 'Debes aceptar las normas.';
    }

    if (!$errores) {
        // Abrimos el archivo para leer y escribir.
        $archivo = fopen($fichero, 'c+');
        if ($archivo) {
            // Bloqueamos el archivo mientras trabajamos con él.
            flock($archivo, LOCK_EX);
            // Leemos las reservas que ya existen.
            rewind($archivo);
            $contenido = stream_get_contents($archivo);
            $lineas = explode("\n", $contenido);
            // Calculamos el siguiente ID.
            $id = 1;
            foreach ($lineas as $linea) {
                $datos = json_decode($linea, true);
                if (is_array($datos) && isset($datos['id'])) {
                    $id = max($id, $datos['id'] + 1);
                }
            }
            // Creamos la nueva reserva.
            $reserva = [
                'id' => $id,
                'nombre' => $nombre,
                'email' => $email,
                'pista' => $pista,
                'fecha' => $fecha,
                'hora' => $hora,
                'materiales' => $materiales
            ];
            // Convertimos la reserva a JSON y la guardamos al final.
            fseek($archivo, 0, SEEK_END);
            fwrite($archivo, json_encode($reserva, JSON_UNESCAPED_UNICODE) . "\n");
            // Cerramos el archivo.
            flock($archivo, LOCK_UN);
            fclose($archivo);
            // Vamos a la página de confirmación.
            header('Location: confirmacion.php?id=' . $id);
            exit;
        }
    }
}
?>

<!DOCTYPE html>

<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Reservar pista</title>
    <link rel="stylesheet" href="https://cdn.simplecss.org/simple.min.css">
</head>

<body>
    <header>
        <h1>Polideportivo del instituto</h1>
        <nav><a href="index.php">Reservas</a></nav>
    </header>
    <main>
        <section>
            <h2>Nueva reserva</h2>
            <?php if ($errores): ?>
                <div class="error">
                    <ul>
                        <?php foreach (array_unique($errores) as $error): ?>
                            <li><?= e($error) ?></li>
                        <?php endforeach; ?>
                    </ul>
                </div>
            <?php endif; ?>

            <form method="POST">
                <label for="nombre">Nombre</label>
                <input id="nombre" name="nombre" type="text" minlength="2"
                    maxlength="60" required value="<?= e($nombre) ?>">

                <label for="email">Email</label>
                <input id="email" name="email" type="email" required
                    value="<?= e($email) ?>">

                <label for="pista">Pista</label>
                <select id="pista" name="pista" required>
                    <option value="">Selecciona una pista</option>
                    <?php foreach ($pistas as $p): ?>
                        <option value="<?= e($p) ?>" <?= $pista === $p ? 'selected' : '' ?>>
                            <?= e($p) ?>
                        </option>
                    <?php endforeach; ?>
                </select>

                <label for="fecha">Fecha</label>
                <input id="fecha" name="fecha" type="date" required
                    min="<?= date('Y-m-d') ?>"
                    max="<?= date('Y-m-d', strtotime('+14 days')) ?>"
                    value="<?= e($fecha) ?>">

                <label>Hora</label>
                <div class="opciones">
                    <?php foreach ($horas as $h): ?>
                        <label>
                            <input type="radio" name="hora" value="<?= e($h) ?>"
                                <?= $hora === $h ? 'checked' : '' ?> required>
                            <?= e($h) ?>
                        </label>
                    <?php endforeach; ?>
                </div>

                <label>Material (opcional)</label>
                <div class="opciones">
                    <?php foreach ($materiales as $m): ?>
                        <label>
                            <input type="checkbox" name="material[]" value="<?= e($m) ?>"
                                <?= in_array($m, $material, true) ? 'checked' : '' ?>>
                            <?= e(ucfirst($m)) ?>
                        </label>
                    <?php endforeach; ?>
                </div>

                <div class="normas">
                    <label>
                        <input type="checkbox" name="normas" value="1"
                            <?= $normas ? 'checked' : '' ?> required>
                        Acepto las normas del polideportivo.
                    </label>
                </div>

                <button type="submit">Reservar</button>
            </form>
        </section>
    </main>
    <footer>Polideportivo del instituto</footer>
</body>

</html>