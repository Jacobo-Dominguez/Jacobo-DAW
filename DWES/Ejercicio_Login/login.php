<?php

declare(strict_types=1);

require_once __DIR__ . '/src/functions.php';
require_once __DIR__ . '/bd.php';

arrancarSesion();

if (isset($_SESSION['usuario'])) {
    header('Location: bienvenida.php');
    exit();
}

$flash = tomarFlash();
$error = '';
$email = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = campoTexto('email');
    $password = campoPassword('password');

    $usuarioEncontrado = buscarUsuarioPorEmail(conexion(), $email);

    if ($usuarioEncontrado !== false && password_verify($password, $usuarioEncontrado['contrasena'])) {
        iniciarSesionUsuario($usuarioEncontrado);
        header('Location: bienvenida.php');
        exit();
    }

    //* Mismo mensaje para "email no existe" y "contraseña incorrecta"
    $error = 'Email o contraseña incorrectos';
    http_response_code(401);
}

require __DIR__ . '/templates/login.tpl.php';
