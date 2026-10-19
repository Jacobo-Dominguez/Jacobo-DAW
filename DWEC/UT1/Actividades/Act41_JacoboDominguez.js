"use strict"
{
    /*
    41. Programa una función que obtenga un numero aleatorio entre 501 y 600. 
    */

    function generarAleatorio() {
        return Math.floor(Math.random() * (600 - 501 + 1)) + 501;
    }

    console.log("Actividad 41. Programa una función que obtenga un numero aleatorio entre 501 y 600.");
    console.log("Número aleatorio: ", generarAleatorio());
    console.log("========================================");

}