"use strict"
{
    /*
    1. Dados dos números indicar cuál es mayor, menor o si son iguales.
    */

    console.log("========================================");
    console.log("Actividad 1: Dados dos números indicar cuál es mayor, menor o si son iguales.");

    let num1 = prompt("Dado 2 numeros saber cual es mayor, menor o si son iguales. Introduce el primer numero: ");
    let num2 = prompt("Dado 2 numeros saber cual es mayor, menor o si son iguales. Introduce el segundo numero: ");

    if (num1 < num2) {
        console.log(`EL numero ${num1} es menor que el numero ${num2}`)
    } else if (num1 > num2) {
        console.log(`El numero ${num1} es mayor que el numero ${num2}`)
    } else {
        console.log(`El numero ${num1} es igual que el numero ${num2}`)
    }

    console.log("========================================")
}