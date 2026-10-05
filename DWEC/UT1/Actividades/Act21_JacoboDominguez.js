"use strict"
{
    /*
    21. Programa una función que invierta las palabras de una cadena de texto, pe. miFuncion("Hola Mundo") devolverá "odnuM aloH".
    */

    function invertirPalabras(cadena) {
        return cadena.split('').reverse().join('');
    }

    console.log("========================================");
    console.log("Actividad 21: Programa una función que invierta las palabras de una cadena de texto");
    console.log("Cadena original: Hola Mundo");
    console.log("Resultado:", invertirPalabras("Hola Mundo"));
    console.log("========================================");
}

