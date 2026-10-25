"use strict"
{
    /*
    9.Realizar una pequeña calculadora, donde el programa solicite dos números y una operación
    aritmética simple (+,-,*,/). El programa debe validar que los datos introducidos por el usuario
    son correctos. Si no lo son, solicitarlos de nuevo, si lo son, mostrar el resultado.
    */

    console.log("========================================");
    console.log("Actividad 9: Calculadora con validación de datos (+, -, *, /)");

    let numero1;
    let numero2;
    let operacion;

    do {
        numero1 = parseInt(prompt("Introduce el primer numero: "));
        numero2 = parseInt(prompt("Introduce el segundo numero: "));
        operacion = prompt("Introduce la operacion (+, -, *, /): ");

        if (isNaN(numero1) || isNaN(numero2) ||
            (operacion != "+" && operacion != "-" && operacion != "*" && operacion != "/")) {
            console.log("Datos incorrectos. Inténtalo de nuevo.");
        }

    } while (isNaN(numero1) || isNaN(numero2) ||
        (operacion != "+" && operacion != "-" && operacion != "*" && operacion != "/"));


    let resultado;

    if (operacion == "+") {
        resultado = numero1 + numero2;
    } else if (operacion == "-") {
        resultado = numero1 - numero2;
    } else if (operacion == "*") {
        resultado = numero1 * numero2;
    } else if (operacion == "/") {
        resultado = numero1 / numero2;
    }

    console.log(`El resultado de ${numero1} ${operacion} ${numero2} es ${resultado}`);

    console.log("========================================");
}