"use strict"
{
    /*
    18. Programa una función que te devuelva el texto recortado seg*/

    function recortarTexto(cadena, separador) {
        let index = cadena.indexOf(separador);
        return cadena.substring(0, index);
    }

    console.log("Actividad 18: Crea una función que te devuelva el texto recortado según un carácter de separación pe. 'Hola que tal'");
    console.log("Texto recortado:", recortarTexto("Hola que tal", " "));
    console.log("========================================");
}