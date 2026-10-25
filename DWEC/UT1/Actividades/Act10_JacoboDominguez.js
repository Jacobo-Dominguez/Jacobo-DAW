"use strict"
{

    /*
    10. Programa una función que determine si un número es primo (aquel que solo es divisible por
    sí mismo y 1) o no, pe. miFuncion(7) devolverá true
    */

    function esPrimo(numero) {
        if (numero < 2) {
            return false;
        }

        for (let i = 2; i < numero; i++) {
            if (numero % i == 0) {
                return false;
            }
        }

        return true;
    }

    console.log("========================================");
    console.log("Actividad 10: Programa una función que determine si un número es primo o no");
    console.log(esPrimo(7));
    console.log(esPrimo(10));
    console.log("========================================");


}