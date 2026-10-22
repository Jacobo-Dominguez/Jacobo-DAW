<?php

function dump($var){
  echo '<pre>'.print_r($var,1).'</pre>';
}


function getCSVContentInArray(String $rutaCSV){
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

//TODO: Mejora esta función para poder elegir el campo que funciona del clave;
function getCSVContentInArray2(string $rutaCSV, ?string $campoClave = null) {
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
        if ($clave != 0) {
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


function getCochesMarkupFromData($data){
  $output = '';
  $output .= '<ul>';

  foreach($data as $clave => $valor){
    $output .= '<li>';
    $output .= $valor['marca'];
    $output .= '</li>';
  }

  $output .= '</ul>';
  return $output;
}


function obtenerCoches(){
    $rutaCSV = __DIR__ . '/../data_source/coches.csv';
    $coches = [];
    if (($archivo = fopen($rutaCSV, 'r')) !== false) {
        // Leer la primera línea del CSV
        $cabeceras = fgetcsv($archivo);

        // Leer los coches
        while (($fila = fgetcsv($archivo)) !== false) {
            if (count($fila) === count($cabeceras)) {
                $coches[] = array_combine($cabeceras, $fila);
            }
        }
        fclose($archivo);
    }
    return $coches;
}

