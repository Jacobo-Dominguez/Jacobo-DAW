<?php

/*
array column
array combine
array filter
arrat keys
array map
array pad
array valks
array values
array pad
array pop
array 
reset

*/

$coches = [
    [
        "marca" => "Toyota",
        "modelo" => "Corolla",
        "color" => "Blanco",
        "matricula" => "1234ABC"
    ],
    [
        "marca" => "BMW",
        "modelo" => "Serie 3",
        "color" => "Negro",
        "matricula" => "5678DEF"
    ],
    [
        "marca" => "Seat",
        "modelo" => "León",
        "color" => "Rojo",
        "matricula" => "9012GHI"
    ],
    [
        "marca" => "Audi",
        "modelo" => "A3",
        "color" => "Azul",
        "matricula" => "3456JKL"
    ],
    [
        "marca" => "Volkswagen",
        "modelo" => "Golf",
        "color" => "Gris",
        "matricula" => "7890MNO"
    ],
    [
        "marca" => "Mercedes-Benz",
        "modelo" => "Clase A",
        "color" => "Plateado",
        "matricula" => "1357PQR"
    ],
    [
        "marca" => "Ford",
        "modelo" => "Focus",
        "color" => "Verde",
        "matricula" => "2468STU"
    ],
    [
        "marca" => "Renault",
        "modelo" => "Clio",
        "color" => "Amarillo",
        "matricula" => "9753VWX"
    ],
    [
        "marca" => "Peugeot",
        "modelo" => "208",
        "color" => "Naranja",
        "matricula" => "8642YZA"
    ],
    [
        "marca" => "Hyundai",
        "modelo" => "Tucson",
        "color" => "Blanco",
        "matricula" => "4321BCD"
    ]
];

// Por consola
$colorBuscado = "Blanco";

foreach ($coches as $coche) {
    if ($coche["color"] == $colorBuscado) {
        echo "Marca: " . $coche["marca"] . "\n";
        echo "Modelo: " . $coche["modelo"] . "\n";
        echo "Color: " . $coche["color"] . "\n";
        echo "Matrícula: " . $coche["matricula"] . "\n";
        echo "-------------------------\n";
    }
}

// Por navegador
$colorBuscado = "Blanco"; 

foreach ($coches as $coche) {
    if ($coche["color"] == $colorBuscado) {
        echo "Marca: " . $coche["marca"] . "<br>";
        echo "Modelo: " . $coche["modelo"] . "<br>";
        echo "Color: " . $coche["color"] . "<br>";
        echo "Matrícula: " . $coche["matricula"] . "<br>";
        echo "<hr>";
    }
}

// $nuevoCoches = [];
// foreach($coches as clave => $coche){ 
//     $matricula = $coche['matricula'];
//     $nuevoCoches[$matricula] = $coche;
// }

// dump($nuevoCoches);

?>
