"use strict"
{
    // 5. Mostrar todos los números que hay entre dos números introducidos por el usuario

    let numero1 = parseInt(prompt("Introduce el primer numero: "));
    let numero2 = parseInt(prompt("Introduce el segundo numero: "));

    for (let i = numero1 + 1; i < numero2; i++) {
        console.log(i);
    }
}