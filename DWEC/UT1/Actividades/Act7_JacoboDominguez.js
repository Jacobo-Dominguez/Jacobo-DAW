"use strict"
{
    //7. Mostrar todos los números divisores de un número introducido por el usuario

    console.log("========================================");
    console.log("Actividad 7: Mostrar todos los números divisores de un número introducido por el usuario");

    let numero = parseInt(prompt("Introduce un numero: "));

    for (let i = 1; i <= numero; i++) {
        if (numero % i == 0) {
            console.log(i);
        }
    }

    console.log("========================================");
}