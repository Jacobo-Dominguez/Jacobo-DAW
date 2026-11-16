<?php

declare(strict_types=1);

require_once __DIR__ . '/src/functions.php';
require_once __DIR__ . '/bd.php';

arrancarSesion();

if (isset($_SESSION['usuario'])) {
    header('Location: bienvenida.php');
    exit();
}

$errores = [];
$nombre = '';
$email = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nombre = campoTexto('nombre');
    $email = campoTexto('email');
    $password = campoPassword('password');
    $password2 = campoPassword('password2');

    $errores = validarRegistro($nombre, $email, $password, $password2);

    //* ¿Email ya registrado? Se comprueba si el email es valido
    if (!isset($errores['email']) && emailRegistrado(conexion(), $email)) {
        $errores['email'] = 'Ya existe un usuario con ese email';
    }

    if ($errores === []) {
        try {
            crearUsuario(conexion(), $nombre, $email, $password);

            //* Mensaje flash
            $_SESSION['flash'] = 'Registro completado, Ya puedes iniciar sesion';
            header('Location: login.php', true, 303);
            exit();
        } catch (PDOException $e) {
            //* 1062 = clave duplicada
            if (($e->errorInfo[1] ?? null) !== 1062) {
                throw $e;
            }
            $errores['email'] = 'Ya existe un usuario con ese email';
        }
    }
    http_response_code(422);
}

require __DIR__ . '/templates/registro.tpl.php';
