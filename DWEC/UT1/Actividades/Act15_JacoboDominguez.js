"use strict"
{
    /*
    15. Indica si un NIF es válido o no

    Un NIF es válido cuando está formado por 8 números y una letra.
    La letra debe coincidir con la que se obtiene al dividir el número
    entre 23 y utilizar el resto como posición dentro de la cadena
    de letras correspondiente al NIF.
    */

    function validarNIF(nif) {
        const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
        const numero = nif.slice(0, -1);
        const letra = nif.slice(-1).toUpperCase();
        const letraCalculada = letras[numero % 23];

        if (letra === letraCalculada) {
            console.log("El NIF " + nif + " es válido.");
        } else {
            console.log("El NIF " + nif + " no es válido.");
        }
    }

    console.log("Actividad 15: Indica si un NIF es válido o no");
    validarNIF("12345678Z");
    validarNIF("30259283Y");
    console.log("========================================");
}
