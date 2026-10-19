"use strict"
{
    /*
    35. Programa  una  función  que  dado  un  array  numérico  devuelve  otro  array  con  los  números 
    elevados al cuadrado, pe. mi_funcion([1, 4, 5]) devolverá [1, 16, 25]
    */

    function numerosAlCuadrado(arrayNumerico) {
        let array = [];
        for (let i = 0; i < arrayNumerico.length; i++) {
            array[i] = arrayNumerico[i] * arrayNumerico[i];
        }
        return array;
    }
    console.log("Actividad 35: Programa  una  función  que  dado  un  array  numérico  devuelve  otro  array  con  los  números elevados al cuadrado");
    console.log("Array de numeros original: [1,4,5]")
    console.log("Array con los numeros elevados al cuadrado: ")
    console.log(numerosAlCuadrado([1, 4, 5]));
    console.log("========================================");
}