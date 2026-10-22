<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

function dump($var){
  echo '<pre>'.print_r($var,1).'</pre>';
}

$coches = [];

// 1. Leemos el archivo entero como texto y lo dividimos por líneas
$lineas = explode("\n", file_get_contents('coches.csv'));

// 2. Extraemos la primera línea para los nombres de campos
if (!empty($lineas)) {
    $nombre_campos = str_getcsv(array_shift($lineas));

    // 3. Recorremos el resto de líneas 
    foreach ($lineas as $linea) {
        if (trim($linea) === '') continue; // Ignora líneas vacías si las hay
        
        $nuevo_coche = str_getcsv($linea);
        $coches[$nuevo_coche[3]] = array_combine($nombre_campos, $nuevo_coche);
    }
}

// Hacer aquí la selección de los coches de un determinado color

// 1. Definimos el color que queremos buscar
$colorBuscado = 'Blanco';

// 2. Filtramos el array con array_filter
$cochesFiltrados = array_filter($coches, function($coche) use ($colorBuscado) {
    // strcasecmp compara sin importar mayúsculas/minúsculas
    return strcasecmp($coche['color'], $colorBuscado) === 0; 
});

// Mostrar el resultado
print_r($cochesFiltrados);

?>