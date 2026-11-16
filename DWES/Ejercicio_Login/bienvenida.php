<?php

declare (strict_types = 1);

require_once __DIR__ .'/src/functions.php';

arrancarSesion();

//* Pagina privada: sin usuario en la sesion, al login
if(!isset($_SESSION['usuario'])){
    header('Location: login.php');
    exit();
}

$nombre = $_SESSION['usuario']['nombre'];

require __DIR__ . '/templates/bienvenida.tpl.php';
