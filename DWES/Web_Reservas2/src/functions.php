<?php

// Lista de pistas disponibles.
function obtenerPistas()
{
    return ['Pádel 1', 'Pádel 2', 'Tenis', 'Baloncesto'];
}

// Lista de horas disponibles.
function obtenerHoras()
{
    return ['16:00', '17:00', '18:00', '19:00', '20:00', '21:00'];
}

// Lista de materiales permitidos.
function obtenerMateriales()
{
    return ['raquetas', 'balón', 'petos'];
}

// Protege los textos antes de mostrarlos en HTML.
function e($texto)
{
    return htmlspecialchars((string) $texto, ENT_QUOTES, 'UTF-8');
}

// Lee las reservas guardadas en el archivo.
function leerReservas($fichero)
{
    if (!is_readable($fichero)) {
        return [];
    }

    $contenido = file_get_contents($fichero);

    if ($contenido === false) {
        return [];
    }

    $reservas = [];

    // Cada línea contiene una reserva en formato JSON.
    foreach (explode("\n", $contenido) as $linea) {
        $reserva = json_decode(trim($linea), true);

        // Solo añadimos registros que tengan un ID.
        if (is_array($reserva) && isset($reserva['id'])) {
            $reservas[] = $reserva;
        }
    }
    return $reservas;
}

// Comprueba los datos recibidos del formulario.
function validarReserva($post)
{
    $errores = [];

    // Recogemos los campos de texto de forma segura.
    $nombre = is_string($post['nombre'] ?? null) ? trim($post['nombre']) : '';
    $email = is_string($post['email'] ?? null) ? trim($post['email']) : '';
    $pista = is_string($post['pista'] ?? null) ? $post['pista'] : '';
    $fecha = is_string($post['fecha'] ?? null) ? $post['fecha'] : '';
    $hora = is_string($post['hora'] ?? null) ? $post['hora'] : '';

    // Comprobamos si se han aceptado las normas.
    $normas = ($post['normas'] ?? '') === '1';

    // Contamos los caracteres del nombre, incluyendo tildes y ñ.
    preg_match_all('/./us', $nombre, $letras);
    $longitud = count($letras[0]);

    if (
        $longitud < 2 ||
        $longitud > 60 ||
        !preg_match("/^[\\p{L}][\\p{L} '\\x{2019}-]*$/u", $nombre)
    ) {
        $errores[] = 'El nombre debe tener entre 2 y 60 caracteres y contener letras válidas.';
    }

    // Validamos el email.
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errores[] = 'Introduce un email válido.';
    }

    // Validamos la pista.
    if (!in_array($pista, obtenerPistas(), true)) {
        $errores[] = 'Selecciona una pista válida.';
    }

    // Comprobamos el formato y el intervalo de fechas.
    $fechaObjeto = DateTimeImmutable::createFromFormat('!Y-m-d', $fecha);
    $erroresFecha = DateTimeImmutable::getLastErrors();

    $fechaValida = $fechaObjeto &&
        $fechaObjeto->format('Y-m-d') === $fecha &&
        (
            $erroresFecha === false ||
            (
                $erroresFecha['warning_count'] === 0 &&
                $erroresFecha['error_count'] === 0
            )
        );

    $hoy = new DateTimeImmutable('today');
    $limite = $hoy->modify('+14 days');

    if (
        !$fechaValida ||
        $fechaObjeto < $hoy ||
        $fechaObjeto > $limite
    ) {
        $errores[] = 'La fecha debe estar entre hoy y los próximos 14 días.';
    }

    // Validamos la hora.
    if (!in_array($hora, obtenerHoras(), true)) {
        $errores[] = 'Selecciona una hora válida.';
    }

    // Recogemos los materiales, que son opcionales.
    $material = $post['material'] ?? [];

    if (!is_array($material)) {
        $errores[] = 'El material seleccionado no es válido.';
        $material = [];
    }

    $materialValidado = [];

    foreach ($material as $m) {
        if (!is_string($m) || !in_array($m, obtenerMateriales(), true)) {
            $errores[] = 'El material seleccionado no es válido.';
            break;
        }

        // Evitamos guardar materiales repetidos.
        if (!in_array($m, $materialValidado, true)) {
            $materialValidado[] = $m;
        }
    }

    // La aceptación de las normas es obligatoria.
    if (!$normas) {
        $errores[] = 'Debes aceptar las normas.';
    }

    // Devolvemos los errores y los datos del formulario.
    return [
        'errores' => $errores,
        'datos' => [
            'nombre' => $nombre,
            'email' => $email,
            'pista' => $pista,
            'fecha' => $fecha,
            'hora' => $hora,
            'material' => $materialValidado,
            'normas' => $normas
        ]
    ];
}

// Guarda una reserva y devuelve su ID.
// Si falla la escritura, devuelve false.
function guardarReserva($fichero, $datos)
{
    // Leemos las reservas existentes para calcular el siguiente ID.
    $reservas = leerReservas($fichero);
    $id = 1;

    foreach ($reservas as $reservaExistente) {
        if (is_numeric($reservaExistente['id'])) {
            $id = max($id, (int) $reservaExistente['id'] + 1);
        }
    }

    // Preparamos los datos que se guardarán.
    $reserva = [
        'id' => $id,
        'nombre' => $datos['nombre'],
        'email' => $datos['email'],
        'pista' => $datos['pista'],
        'fecha' => $datos['fecha'],
        'hora' => $datos['hora'],
        'materiales' => $datos['material'],
        'normas' => $datos['normas']
    ];

    // Comprobamos si el archivo termina en un salto de línea.
    $contenido = is_readable($fichero) ? file_get_contents($fichero) : '';

    if ($contenido === false) {
        return false;
    }

    $separador = (
        $contenido !== '' &&
        substr($contenido, -1) !== "\n"
    ) ? "\n" : '';

    // Convertimos la reserva a JSON y la añadimos al archivo.
    $resultado = file_put_contents(
        $fichero,
        $separador . json_encode($reserva, JSON_UNESCAPED_UNICODE) . "\n",
        FILE_APPEND | LOCK_EX
    );

    // Si la escritura falla, no confirmamos la reserva.
    return $resultado === false ? false : $id;
}

// Busca una reserva utilizando su ID.
function buscarReservaPorId($fichero, $id)
{
    foreach (leerReservas($fichero) as $reserva) {
        if ((string) $reserva['id'] === (string) $id) {
            return $reserva;
        }
    }

    return null;
}

// Filtra las reservas por pista y fecha.
function filtrarReservas($reservas, $pista, $fecha)
{
    $reservas = array_filter($reservas, function ($reserva) use ($pista, $fecha) {
        return (
            !$pista ||
            ($reserva['pista'] ?? '') === $pista
        ) && (
            !$fecha ||
            ($reserva['fecha'] ?? '') === $fecha
        );
    });

    // Ordenamos por fecha y después por hora.
    usort($reservas, function ($a, $b) {
        return [
            $a['fecha'] ?? '',
            $a['hora'] ?? ''
        ] <=> [
            $b['fecha'] ?? '',
            $b['hora'] ?? ''
        ];
    });

    return $reservas;
}