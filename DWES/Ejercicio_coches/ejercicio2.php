<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

function dump($var){
  echo '<pre>'.print_r($var,1).'</pre>';
}

$coches = [];

if (($fd = fopen('/data_source/coches.csv','r')) !== false) {
  if(($nombre_campos = fgetcsv($fd)) !== false){
    
    while(($nuevo_coche = fgetcsv($fd)) !== false){
      
      $coches[$nuevo_coche[3]] = array_combine($nombre_campos,$nuevo_coche);
    }
    fclose($fd);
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