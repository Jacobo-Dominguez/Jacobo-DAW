"use strict"
{
    /*
    22. Programa una función para contar el número de veces que se repite una palabra en un texto 
    largo, pe. miFuncion("hola mundo adios mundo", "mundo") devolverá 2. 
    */

    function contarPalabra(texto, palabra) {
        let contador = 0;
        let palabras = texto.split(" ");
        for (let i = 0; i < palabras.length; i++) {
            if (palabras[i] === palabra) {
                contador++;
            }
        }
        return contador;
    }

    console.log("Actividad 22: Programa una función para contar el número de veces que se repite una palabra en un texto largo");
    console.log("Texto: hola mundo adios mundo");
    console.log("Palabra a contar: mundo");
    console.log("Resultado:", contarPalabra("hola mundo adios mundo", "mundo"));
    console.log("========================================");
}
