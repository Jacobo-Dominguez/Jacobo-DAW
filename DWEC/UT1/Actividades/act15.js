"use strict"
{
    /*
    15. Indica si un NIF es válido o no*/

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

    validarNIF("12345678Z");
    validarNIF("30259283Y");
}
