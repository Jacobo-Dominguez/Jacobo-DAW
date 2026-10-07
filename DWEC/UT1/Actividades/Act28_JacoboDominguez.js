"use strict"
{
    /*
    28. En un vector de cadenas, indicar: 
    a. La cadena más corta. 
    b. La cadena más larga. 
    c. La cadena con más letras ‘a’. 
    d. Cuántas cadenas hay que tengan la ‘b’ y cuáles son.
    */

    console.log("Actividad 28: En un vector de cadenas, indicar various estadísticas");
    // Vector de cadenas
    let vector = ["hola","programacion","javascript","ordenador","casa","biblioteca"];
    console.log("VECTOR ORIGINAL:", vector);
    // ---------------------------------------------------------
    // a. La cadena más corta
    // ---------------------------------------------------------
    let cadenaCorta = vector[0];
    for (let cadena of vector) {
        if (cadena.length < cadenaCorta.length) {
            cadenaCorta = cadena;
        }
    }
    console.log("a. La cadena más corta es:", cadenaCorta);
    // ---------------------------------------------------------
    // b. La cadena más larga
    // ---------------------------------------------------------
    let cadenaLarga = vector[0];
    for (let cadena of vector) {
        if (cadena.length > cadenaLarga.length) {
            cadenaLarga = cadena;
        }
    }
    console.log("b. La cadena más larga es:", cadenaLarga);
    // ---------------------------------------------------------
    // c. La cadena con más letras 'a'
    // ---------------------------------------------------------
    let cadenaMasA = vector[0];
    let mayorCantidadA = 0;
    for (let cadena of vector) {
        let cantidadA = 0;
        for (let letra of cadena) {
            if (letra.toLowerCase() === "a") {
                cantidadA++;
            }
        }
        // Si esta cadena tiene más 'a' que la anterior,la guardamos
        if (cantidadA > mayorCantidadA) {
            mayorCantidadA = cantidadA;
            cadenaMasA = cadena;
        }
    }
    console.log("c. Cadena con más letras 'a':", cadenaMasA);
    console.log("   Cantidad de letras 'a':", mayorCantidadA);
    // ---------------------------------------------------------
    // d. Cuántas cadenas tienen la 'b' y cuáles son
    // ---------------------------------------------------------
    let cadenasConB = [];
    for (let cadena of vector) {
        if (cadena.toLowerCase().includes("b")) {
            cadenasConB.push(cadena);
        }
    }
    console.log("d. Cantidad de cadenas que tienen la 'b':", cadenasConB.length);
    console.log("   Cadenas que tienen la 'b':", cadenasConB);
    console.log("========================================");
}
