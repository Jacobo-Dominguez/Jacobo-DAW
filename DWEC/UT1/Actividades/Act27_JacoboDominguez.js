"use strict"
{
    /*
    27. En un vector de números, indicar:  
    a. El número de elementos del vector. 
    b. Cuántos son pares y cuántos impares y cuáles son. 
    c. La suma de todos los números negativos. 
    d. El producto de todos los números positivos. 
    e. Cuántos son primos y cuáles son. 
    f. Los números que ocupan las posiciones pares del vector. 
    g. El número mayor. 
    h. El número menor. 
    i. La media de todos los números, los números que están por encima y los que están por debajo. 
    j. El vector ordenado de mayor a menos y viceversa. 
    k. Buscar un valor introducido por el usuario e indicar si existe o no. 
    */

    


    console.log("Actividad 27: En un vector de números, indicar varias estadísticas");
    
    let vector = [4, -7, 11, 8, -3, 15, 2, 9, -10, 6];
    console.log("VECTOR ORIGINAL:", vector);
    // ---------------------------------------------------------
    // a. Número de elementos
    // ---------------------------------------------------------
    console.log("\na. Número de elementos:", vector.length);
    let pares = [];
    let impares = [];
    for (let numero of vector) {
        if (numero % 2 === 0) {
            pares.push(numero);
        } else {
            impares.push(numero);
        }
    }
    // ---------------------------------------------------------
    // b. Cantidad de numeros pare e impares
    // ---------------------------------------------------------
    console.log("\nb. Cantidad de pares:", pares.length);
    console.log("   Números pares:", pares);
    console.log("   Cantidad de impares:", impares.length);
    console.log("   Números impares:", impares);
    // ---------------------------------------------------------
    // c. Suma de todos los números negativos
    // ---------------------------------------------------------
    let sumaNegativos = 0;
    for (let numero of vector) {
        if (numero < 0) {
            sumaNegativos += numero;
        }
    }
    console.log("c. Suma de números negativos:", sumaNegativos);
    // ---------------------------------------------------------
    // d. Producto de todos los números positivos
    // ---------------------------------------------------------
    let productoPositivos = 1;
    for (let numero of vector) {
        if (numero > 0) {
            productoPositivos *= numero;
        }
    }
    console.log("d. Producto de números positivos:", productoPositivos);
    // ---------------------------------------------------------
    // e. Cuántos son primos y cuáles son
    // ---------------------------------------------------------
    let primos = [];
    function esPrimo(numero) {
        if (numero < 2) {
            return false;
        }
        for (let i = 2; i < numero; i++) {
            if (numero % i === 0) {
                return false;
            }
        }
        return true;
    }
    for (let numero of vector) {
        if (esPrimo(numero)) {
            primos.push(numero);
        }
    }
    console.log("e. Cantidad de números primos:", primos.length);
    console.log("   Números primos:", primos);
    // ---------------------------------------------------------
    // f. Números que ocupan las posiciones pares
    // ---------------------------------------------------------
    let posicionesPares = [];
    for (let i = 0; i < vector.length; i++) {
        if (i % 2 === 0) {
            posicionesPares.push(vector[i]);
        }
    }
    console.log("f. Números en posiciones pares:", posicionesPares);
    // ---------------------------------------------------------
    // g. Número mayor
    // ---------------------------------------------------------
    let mayor = vector[0];
    for (let numero of vector) {
        if (numero > mayor) {
            mayor = numero;
        }
    }
    console.log("g. Número mayor:", mayor);
    // ---------------------------------------------------------
    // h. Número menor
    // ---------------------------------------------------------
    let menor = vector[0];
    for (let numero of vector) {
        if (numero < menor) {
            menor = numero;
        }
    }
    console.log("h. Número menor:", menor);
    // ---------------------------------------------------------
    // i. Media, números por encima y por debajo
    // ---------------------------------------------------------
    let suma = 0;
    for (let numero of vector) {
        suma += numero;
    }
    let media = suma / vector.length;
    let porEncima = [];
    let porDebajo = [];
    for (let numero of vector) {
        if (numero > media) {
            porEncima.push(numero);
        }
        if (numero < media) {
            porDebajo.push(numero);
        }
    }
    console.log("i. Media:", media);
    console.log("   Números por encima de la media:", porEncima);
    console.log("   Números por debajo de la media:", porDebajo);
    // ---------------------------------------------------------
    // j. Vector ordenado de mayor a menor y de menor a mayor
    // ---------------------------------------------------------
    let mayorAMenor = [...vector];
    let menorAMayor = [...vector];
    // Ordenar de menor a mayor
    menorAMayor.sort(function (a, b) {
        return a - b;
    });
    // Ordenar de mayor a menor
    mayorAMenor.sort(function (a, b) {
        return b - a;
    });
    console.log("j. De menor a mayor:", menorAMayor);
    console.log("   De mayor a menor:", mayorAMenor);
    // ---------------------------------------------------------
    // k. Buscar un valor introducido por el usuario
    // ---------------------------------------------------------
    let valorBuscado = Number(prompt("Introduce un número para buscar:"));
    let encontrado = false;
    for (let numero of vector) {
        if (numero === valorBuscado) {
            encontrado = true;
            break;
        }
    }
    if (encontrado) {
        console.log("k. El número", valorBuscado, "EXISTE en el vector.");
    } else {
        console.log("k. El número", valorBuscado, "NO EXISTE en el vector.");
    }
    console.log("========================================");
}
