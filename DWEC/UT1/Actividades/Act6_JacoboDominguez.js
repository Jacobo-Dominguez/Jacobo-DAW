"use strict"
{
    //6. Mostrar todos los números impares que hay entre dos números introducidos por el usuario.

    console.log("========================================");
    console.log("Actividad 6: Mostrar todos los números impares que hay entre dos números introducidos por el usuario");

    let numero1 = parseInt(prompt("Introduce el primer numero: "));
    let numero2 = parseInt(prompt("Introduce el segundo numero: "));

    for (let i = numero1 + 1; i < numero2; i++) {
        if (i % 2 != 0) {
            console.log(i);
        }
    }

    console.log("========================================");
}