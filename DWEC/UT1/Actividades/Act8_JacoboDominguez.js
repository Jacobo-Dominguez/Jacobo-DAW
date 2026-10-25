"use strict"
{

    // 8. Mostrar la tabla de multiplicar de un número introducido por pantalla

    console.log("========================================");
    console.log("Actividad 8: Mostrar la tabla de multiplicar de un número introducido por pantalla");

    let numero = parseInt(prompt("Introduce un numero: "));

    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} * ${i} = ${numero * i}`);
    }

    console.log("========================================");
}