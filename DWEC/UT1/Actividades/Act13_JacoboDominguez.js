"use strict"
{
    /*
    13. Programa una función que calcule el factorial de un número (El factorial de un entero positivo
    n, se define como el producto de todos los números enteros positivos desde 1 hasta n), pe.
    miFuncion(5) devolverá 120*/

    function factorial(numero){
        if (numero < 0){
            console.log("El factorial no está definido para números negativos.");
        }else if (numero === 0 || numero === 1){
            console.log("El factorial de " + numero + " es 1");
        }
        else {
            let resultado = 1;
            for (let i = 2; i <= numero; i++){
                resultado *= i;
            }
            console.log("El factorial de " + numero + " es " + resultado);
        }
    }

    function factorialRecursivo(numero) {
        if (numero < 0) {
            console.log("El factorial no está definido para números negativos.");
        } else if (numero === 0 || numero === 1) {
            return 1;
        } else {
            return numero * factorialRecursivo(numero - 1);
        }
    }

    console.log("Actividad 13: Programa una función que calcule el factorial de un número");
    factorial(5);
    console.log("Haciendo la funcion en recursivo: " + factorialRecursivo(5)); 
    console.log("========================================");
}