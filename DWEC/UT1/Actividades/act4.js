"use strict"
{
    /* 4. Utilizando un bucle, mostrar la suma, el producto y la media de los números introducidos
    hasta introducir un número negativo y entonces mostrar el resultado */

    let numero;
    let suma = 0;
    let producto = 1;
    let cantidad = 0;

    do {
        numero = parseInt(prompt("Introduce un numero: "));

        if (numero >= 0) {
            suma += numero;
            producto *= numero;
            cantidad++;
        }
    } while (numero >= 0);

    let media = suma / cantidad;

    console.log("La suma es: " + suma);
    console.log("El producto es: " + producto);
    console.log("La media es: " + media);
}