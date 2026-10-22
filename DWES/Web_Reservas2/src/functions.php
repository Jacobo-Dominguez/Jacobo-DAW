<?php

// ─────────────────────────────────────────────────────────────────
// Funciones de lectura / escritura del CSV
// ─────────────────────────────────────────────────────────────────

/**
 * Lee el archivo CSV y devuelve un array de reservas.
 * Cada reserva es un array asociativo con las cabeceras del CSV como claves.
 *
 * @param  string     $path  Ruta absoluta al archivo CSV
 * @return array|null        Array de reservas, o null si no se puede abrir
 */
function getCSVData($path)
{
    $data = [];

    if (($fh = fopen($path, 'r')) !== false) {
        // Primera fila → cabeceras
        $cabeceras = fgetcsv($fh);

        while (($campos = fgetcsv($fh)) !== false) {
            // array_combine crea ['nombre' => 'Jacobo', 'email' => '...', ...]
            $data[] = array_combine($cabeceras, $campos);
        }

        fclose($fh);
        return $data;
    }

    return null;
}

/**
 * Añade una nueva reserva al final del archivo CSV.
 *
 * @param  string $path   Ruta absoluta al archivo CSV
 * @param  array  $datos  Array con los campos validados de la reserva
 * @return bool           true si se guardó correctamente, false si hubo error
 */
function guardarReservaCSV($path, $datos)
{
    if (($fh = fopen($path, 'a')) === false) {
        return false;
    }

    // El material es un array; lo guardamos separado por ";"
    $materialStr = implode(';', $datos['material']);

    $resultado = fputcsv($fh, [
        $datos['nombre'],
        $datos['email'],
        $datos['pista'],
        $datos['fecha'],
        $datos['hora'],
        $materialStr,
    ]);

    fclose($fh);

    return $resultado !== false;
}

// ─────────────────────────────────────────────────────────────────
// Funciones de filtrado (GET — listado)
// ─────────────────────────────────────────────────────────────────

/**
 * Lee los parámetros GET y devuelve solo los filtros que sean válidos.
 * Si un filtro no es válido, no aparece en el array devuelto.
 *
 * @return array  Array con claves 'pista' y/o 'fecha' solo si son válidas
 */
function getValidFiltersFromQueryString()
{
    $filters = [
        'pista' => FILTER_UNSAFE_RAW,
        'fecha' => FILTER_UNSAFE_RAW,
    ];

    $filtrosSinValidar = filter_input_array(INPUT_GET, $filters);

    // Las funciones privadas reciben $filtrosSinValidar por referencia
    // y hacen unset() del campo si no es válido
    _validateFilterPista($filtrosSinValidar);
    _validateFilterFecha($filtrosSinValidar);

    return $filtrosSinValidar;
}

// ─────────────────────────────────────────────────────────────────
// Funciones auxiliares privadas (prefijo _)
// ─────────────────────────────────────────────────────────────────

/**
 * Valida el filtro 'pista' del array de filtros GET.
 * Si no es válido, lo elimina del array con unset().
 *
 * @param  array &$filtro  Array de filtros, pasado por referencia
 */
function _validateFilterPista(&$filtro)
{
    if (
        isset($filtro['pista'])
        && !empty($filtro['pista'])
        && in_array($filtro['pista'], PISTAS_VALIDAS, true)
    ) {
        return; // Es válido, no hacemos nada
    }

    unset($filtro['pista']); // No es válido → lo eliminamos
}

/**
 * Valida el filtro 'fecha' del array de filtros GET.
 * Si no es válido, lo elimina del array con unset().
 *
 * @param  array &$filtro  Array de filtros, pasado por referencia
 */
function _validateFilterFecha(&$filtro)
{
    if (isset($filtro['fecha']) && !empty($filtro['fecha'])) {
        $partes = explode('-', $filtro['fecha']);

        if (
            count($partes) === 3
            && is_numeric($partes[0])
            && is_numeric($partes[1])
            && is_numeric($partes[2])
            && checkdate((int) $partes[1], (int) $partes[2], (int) $partes[0])
        ) {
            return; // Fecha válida
        }
    }

    unset($filtro['fecha']); // No es válida → la eliminamos
}


/**
 * Filtra una reserva individual según los filtros activos.
 * Devuelve true si la reserva pasa el filtro (debe incluirse).
 *
 * @param  array $reserva  Reserva a evaluar
 * @param  array $filtros  Array de filtros válidos (puede tener 'pista' y/o 'fecha')
 * @return bool
 */
function filtraFechaPista($reserva, $filtros)
{
    $pasaFiltroPista = true;
    $pasaFiltroFecha = true;

    // Si hay filtro de pista, comprobamos que coincida
    if (isset($filtros['pista'])) {
        if ($reserva['pista'] !== $filtros['pista']) {
            $pasaFiltroPista = false;
        }
    }

    // Si hay filtro de fecha, comprobamos que coincida
    if (isset($filtros['fecha'])) {
        if ($reserva['fecha'] !== $filtros['fecha']) {
            $pasaFiltroFecha = false;
        }
    }

    return $pasaFiltroPista && $pasaFiltroFecha;
}

// ─────────────────────────────────────────────────────────────────
// Funciones de validación del formulario POST (reservar)
// ─────────────────────────────────────────────────────────────────

/**
 * Valida todos los datos recibidos del formulario de reserva.
 *
 * @param  array $post  Array $_POST con los datos enviados
 * @return array        ['errores' => [...], 'datos' => [...]]
 */
function validarReserva($post)
{
    $errores = [];

    // Campos de texto simples
    $nombre = is_string($post['nombre'] ?? null) ? trim($post['nombre']) : '';
    $email = is_string($post['email'] ?? null) ? trim($post['email']) : '';
    $pista = is_string($post['pista'] ?? null) ? $post['pista'] : '';
    $fecha = is_string($post['fecha'] ?? null) ? $post['fecha'] : '';
    $hora = is_string($post['hora'] ?? null) ? $post['hora'] : '';

    // Validación del nombre (2–60 caracteres, solo letras y espacios)
    if (mb_strlen($nombre) < 2 || mb_strlen($nombre) > 60) {
        $errores[] = 'El nombre debe tener entre 2 y 60 caracteres.';
    }

    // Validación del email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errores[] = 'Introduce un email válido.';
    }

    // Validación de la pista (debe estar en la lista de PISTAS_VALIDAS)
    if (!in_array($pista, PISTAS_VALIDAS, true)) {
        $errores[] = 'Selecciona una pista válida.';
    }

    // Validación de la fecha (formato Y-m-d, hoy o los próximos 14 días)
    $erroresFecha = [];
    _validateFormFecha($fecha, $erroresFecha);
    $errores = array_merge($errores, $erroresFecha);

    // Validación de la hora
    if (!in_array($hora, HORAS_VALIDAS, true)) {
        $errores[] = 'Selecciona una hora válida.';
    }

    // Material (opcional, array de strings)
    $material = $post['material'] ?? [];

    if (!is_array($material)) {
        $errores[] = 'El material seleccionado no es válido.';
        $material = [];
    }

    $materialValidado = [];
    foreach ($material as $m) {
        if (!is_string($m) || !in_array($m, MATERIALES_VALIDOS, true)) {
            $errores[] = 'El material seleccionado no es válido.';
            break;
        }
        if (!in_array($m, $materialValidado, true)) {
            $materialValidado[] = $m;
        }
    }

    // Normas (checkbox obligatorio)
    $normas = ($post['normas'] ?? '') === '1';
    if (!$normas) {
        $errores[] = 'Debes aceptar las normas del polideportivo.';
    }

    return [
        'errores' => $errores,
        'datos' => [
            'nombre' => $nombre,
            'email' => $email,
            'pista' => $pista,
            'fecha' => $fecha,
            'hora' => $hora,
            'material' => $materialValidado,
            'normas' => $normas,
        ],
    ];
}

// ─────────────────────────────────────────────────────────────────
// Funciones auxiliares privadas (prefijo _)
// ─────────────────────────────────────────────────────────────────


/**
 * Valida la fecha del formulario POST.
 * Debe tener formato Y-m-d, ser real, y estar entre hoy y +14 días.
 *
 * @param  string $fecha    Fecha enviada por POST
 * @param  array  &$errores Array de errores, se añaden por referencia
 */
function _validateFormFecha($fecha, &$errores)
{
    $partes = explode('-', $fecha);

    if (
        count($partes) !== 3
        || !is_numeric($partes[0])
        || !is_numeric($partes[1])
        || !is_numeric($partes[2])
        || !checkdate((int) $partes[1], (int) $partes[2], (int) $partes[0])
    ) {
        $errores[] = 'La fecha introducida no es válida.';
        return;
    }

    $fechaObj = DateTimeImmutable::createFromFormat('!Y-m-d', $fecha);
    $hoy = new DateTimeImmutable('today');
    $limite = $hoy->modify('+14 days');

    if ($fechaObj < $hoy || $fechaObj > $limite) {
        $errores[] = 'La fecha debe estar entre hoy y los próximos 14 días.';
    }
}
