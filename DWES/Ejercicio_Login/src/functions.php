<?php

declare(strict_types=1);

// SESIÓN 

/* Inicia la sesión con opciones seguras. Se llama al principio de cada controlador, 
antes de enviar cualquier salida.
*/
function arrancarSesion(): void
{
    session_start([
        'use_strict_mode' => true,   // rechaza SID que el servidor no ha creado
        'cookie_httponly' => true,   // JavaScript no puede leer la cookie
        'cookie_samesite' => 'Lax',  // limita el envío de la cookie desde otras webs
    ]);
}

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
function tomarFlash(): string
{
    $mensaje = $_SESSION['flash'] ?? '';
    unset($_SESSION['flash']);
    return is_string($mensaje) ? $mensaje : '';
}


// ENTRADA Y SALIDA DE TEXTO

//* Escapar al mostrar
function e(string $texto): string
{
    return htmlspecialchars($texto, ENT_QUOTES, 'UTF-8');
}

//* Texto del formulario: siempre string y sin espacios sobrantes
function campoTexto(string $clave): string
{
    $valor = $_POST[$clave] ?? '';
    return is_string($valor) ? trim($valor) : '';
}

//* Contraseñas: string, pero sin trim(un espacio puede ser parte de la contraseña)
function campoPassword(string $clave): string
{
    $valor  = $_POST[$clave] ?? '';
    return is_string($valor) ? $valor : '';
}

// VALIDAR EL REGISTRO

//* Devuelve un array con un mensaje por cada campo incorrecto (vacio=correcto)
function validarRegistro(string $nombre, string $email, string $password, string $password2): array
{
    $errores = [];
    if ($nombre === '') {
        $errores['nombre'] = 'El nombre es obligatorio';
    }

    if ($email === '') {
        $errores['email'] = 'El email es oblogatorio';
    } elseif (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
        $errores['email'] = 'El email no tiene un formato valido';
    }

    if ($password === '') {
        $errores['password'] = 'La contraseña es oblogatoria';
    } elseif (mb_strlen($password) < 8) {
        $errores['password'] = 'La contraseña deber tener al menos 8 caracteres';
    }

    if ($password2 === '') {
        $errores['password2'] = 'Repite la contraseña';
    } elseif ($password !== $password2) {
        $errores['password2'] = 'Las contraseñas no coinciden';
    }

    return $errores;
}


// BASE DE DATOS

//* Funcion para saber si un email ya ha sido registrado
function emailRegistrado(PDO $pdo, string $email): bool
{
    $consulta = $pdo->prepare('SELECT id FROM usuarios WHERE email = :email');
    $consulta->execute(['email' => $email]);
    return $consulta->fetch() !== false;
}

//*Inserta un usuario nuevo guardando el HASH de la contraseña
function crearUsuario(PDO $pdo, string $nombre, string $email, string $password): void
{
    $consulta = $pdo->prepare('INSERT INTO usuarios(email, nombre, contrasena) VALUES (:email, :nombre, :contrasena)');
    $consulta->execute([
        'email' => $email,
        'nombre' => $nombre,
        'contrasena' => password_hash($password, PASSWORD_DEFAULT),
    ]);
}

function buscarUsuarioPorEmail(PDO $pdo, string $email): array|false
{
    $consulta = $pdo->prepare('SELECT id,nombre,contrasena FROM usuarios WHERE email = :email');
    $consulta->execute(['email' => $email]);
    return $consulta->fetch();
}
