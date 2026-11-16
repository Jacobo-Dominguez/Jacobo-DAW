<?php

declare(strict_types=1);

// SESIÓN 

//* Guarda al usuario en la sesión (tras generar el SID)
function iniciarSesionUsuario(array $usuario): void
{
    session_regenerate_id(true); //* SID nuevo y se borra la sesión antigua
    $_SESSION['usuario'] = [
        'id' => (int) $usuario['id'],
        'nombre' => $usuario['nombre'],
    ];
}

//* Cierre completo: datos + cookie + sesión en el servidor
function cerraSesion(): void
{
    $_SESSION = [];
    $p = session_get_cookie_params();
    setcookie(session_name(), '', time() - 3600, $p['path'], $p['domain'], $p['secure'], $p['httponly']);
    session_destroy();
}

//* Mensaje flash: se lee y se borra
function tomarFlash(): string {
    $mensaje = $_SESSION['flash'] ?? '';
    unset($_SESSION['flash']);
    return is_string($mensaje) ? $mensaje: '';
}


// ENTRADA Y SALIDA DE TEXTO

//* Escapar al mostrar
function e(string $texto): string{
    return htmlspecialchars($texto, ENT_QUOTES, 'UTF-8');
}