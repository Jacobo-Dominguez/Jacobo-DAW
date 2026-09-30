"use strict"
{
    /*
    12.  Programa una función para convertir grados Celsius a Fahrenheit y viceversa, pe.
    miFuncion(0,"C") devolverá 32°F*/

    function convertirGrados(grados, unidad) {
        if (unidad === "C") {
            let fahrenheit = (grados * 9/5) + 32;
            console.log(grados + "°C son " + fahrenheit + "°F");
        } else if (unidad === "F") {
            let celsius = (grados - 32) * 5/9;
            console.log(grados + "°F son " + celsius + "°C");
        } else {
            console.log("Unidad no válida. Usa 'C' para Celsius o 'F' para Fahrenheit.");
        }
    }
    console.log("Actividad 12: Programa una función para convertir grados Celsius a Fahrenheit y viceversa");
    convertirGrados(0, "C");
    convertirGrados(32, "F");
    convertirGrados(100,"X");
    console.log("========================================");
    
}