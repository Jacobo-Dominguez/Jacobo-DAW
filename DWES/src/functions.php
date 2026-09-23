<?php

function dump($var){
  echo '<pre>'.print_r($var,1).'</pre>';
}


function getCSVContentInArray(String $rutaCSV){
  //TODO: Mejora esta función para poder elegir el campo que funciona del clave;

  $contenidoArchivo = file_get_contents($rutaCSV);
  $contenidoArchivo = trim($contenidoArchivo);
  $lineasCSV =explode("\n",$contenidoArchivo);

  $encabezadoCadena = reset($lineasCSV);
  $encabezadoArray = explode(',', $encabezadoCadena);

  $encabezadoArrayNuevo = array_map('trim',$encabezadoArray);

  $coches = [];

  foreach($lineasCSV as $clave => $linea){
    if($clave != 0){
      $camposLinea = explode(',', $linea); 

      $coche = array_combine($encabezadoArrayNuevo,$camposLinea);

      $coches[]= $coche; 
    }  
  }
  return $coches;
}


function getCSVContentInArray2(string $rutaCSV, string $campoClave = null) {
    // Leer contenido del archivo
    $contenidoArchivo = file_get_contents($rutaCSV);
    $contenidoArchivo = trim($contenidoArchivo);

    // Separar líneas
    $lineasCSV = explode("\n", $contenidoArchivo);

    // Encabezado
    $encabezadoCadena = reset($lineasCSV);
    $encabezadoArray = explode(',', $encabezadoCadena);
    $encabezadoArrayNuevo = array_map('trim', $encabezadoArray);

    

    $coches = [];

    foreach ($lineasCSV as $clave => $linea) {
        if ($clave != 0) { // Saltar encabezado
            $camposLinea = explode(',', $linea);
            $camposLinea = array_map('trim', $camposLinea);

            $coche = array_combine($encabezadoArrayNuevo, $camposLinea);

            // Usar campo clave si se especifica
            if ($campoClave !== null && isset($coche[$campoClave])) {
                $coches[$coche[$campoClave]] = $coche;
            } else {
                $coches[] = $coche;
            }
        }
    }

    return $coches;
}
