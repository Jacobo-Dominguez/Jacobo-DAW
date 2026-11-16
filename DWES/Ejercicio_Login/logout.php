<?php

declare(strict_types=1);

require_once __DIR__ . '/src/functions.php';

arrancarSesion();
cerraSesion();

header('Location: login.php');
exit();
