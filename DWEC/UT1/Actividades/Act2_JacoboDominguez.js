"use strict"
{
    /*
    2. Modifica el programa anterior: si los números no son un número o son menores o iguales a 
    ceros, que los vuelva a pedir. 
    */

    console.log("========================================");
    console.log("Actividad 2: Si los números no son un número o son menores o iguales a cero, que los vuelva a pedir");

    let num1, num2;

    // Bucle para pedir el primer número válido
    do {
        num1 = parseInt(prompt("Introduce el primer número (mayor que 0):"), 10);
    } while (isNaN(num1) || num1 <= 0);

    // Bucle para pedir el segundo número válido
    do {
        num2 = parseInt(prompt("Introduce el segundo número (mayor que 0):"), 10);
    } while (isNaN(num2) || num2 <= 0);

    // Comparar y mostrar resultados
    if (num1 < num2) {
        console.log(`El primer número (${num1}) es menor que el segundo número (${num2}).`);
    } else if (num1 > num2) {
        console.log(`El primer número (${num1}) es mayor que el segundo número (${num2}).`);
    } else {
        console.log(`El primer número (${num1}) es igual que el segundo número (${num2}).`);
    }

    console.log("========================================");
}






