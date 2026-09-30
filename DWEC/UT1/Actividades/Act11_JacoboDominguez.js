"use strict"
{
    /*
    11.  Programa  una  función  que  determine  si  un  número  es  par  o  impar,  pe.  miFuncion(29) 
    devolverá Impar. 
    */

    function esParImpar(numero) {
        if (numero%2 === 0) {
            console.log("El numero " + numero + " es par");
        } else {
            console.log("El numero " + numero + " es impar");
        }
    }

    console.log("========================================");
    console.log("Actividad 11: Programa una función que determine si un número es par o impar");
    esParImpar(29);
    esParImpar(28);
    console.log("========================================");
    

}