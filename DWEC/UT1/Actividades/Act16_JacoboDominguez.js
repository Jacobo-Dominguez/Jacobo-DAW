"use strict"
{
    /*
    16. Crea una función para dibujar un patrón de diente de sierra inverso en un cuadro de texto.
    Con un carácter y un número que indique el mayor número de caracteres en la base (inversa)
    del patrón.
    Ejemplo 1. Datos de entrada: 'A' y 5
    AAAAA
    AAAA
    AAA
    AA
    A
    */

    function dienteSierraInverso(caracter, numero) {
        let resultado = "";

        for (let i = numero; i >= 1; i--) {
            resultado += caracter.repeat(i) + "\n";
        }

        console.log(resultado);
    }

    console.log("Actividad 16: Crea una función para dibujar un patrón de diente de sierra inverso");
    dienteSierraInverso("A", 5);
    console.log("========================================");
}