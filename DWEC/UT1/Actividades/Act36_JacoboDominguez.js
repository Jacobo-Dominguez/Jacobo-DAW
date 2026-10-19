"use strict"
{
    /*
    36. Programa una función que dado un array devuelva el número más alto y el más bajo de dicho 
    array, p.e. miFuncion([1,5,34,99,-2]) devolverá [99,-60]
    */
    function numeroMasAltoYMasBajo(array) {
        let max = array[0];
        let min = array[0];
        for (let i = 1; i < array.length; i++) {
            if (array[i] > max) {
                max = array[i];
            }
            if (array[i] < min) {
                min = array[i];
            }
        }
        return [max, min];
    }
    console.log("Actividad 36. Programa una función que dado un array devuelva el número más alto y el más bajo de dicho array");
    console.log("Array de numeros original: [1,5,34,99,-2]");
    console.log("Array con el numero mas alto y el mas bajo: ")
    console.log(numeroMasAltoYMasBajo([1, 5, 34, 99, -2]));
    console.log("========================================");
}