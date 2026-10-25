"use strict"
{
    // 5. Mostrar todos los números que hay entre dos números introducidos por el usuario

    console.log("========================================");
    console.log("Actividad 5: Mostrar todos los números que hay entre dos números introducidos por el usuario");

    let numero1 = parseInt(prompt("Para ver todos los numeros entre 2 numeros, introduce el primer numero: "));
    let numero2 = parseInt(prompt("Para ver todos los numeros entre 2 numeros, introduce el segundo numero: "));

    for (let i = numero1 + 1; i < numero2; i++) {
        console.log(i);
    }

    console.log("========================================")
}