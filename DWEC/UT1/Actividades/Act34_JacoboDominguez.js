"use strict"
{
    /*
    34. Programa una función que valide que un texto sea un email válido, p.e. miFuncion 
    (“javier.ferrer@iesmartinezm.es”) devolverá verdadero. NOTA: caracteres, números, puntos 
    guión alto y bajo+@+caracteres, números+.+al menos dos caracteres. 
    */

    console.log("Actividad 34. Programa una función que valide que un texto sea un email válido");

    function validarEmail(email) {
        // Comprobamos que el email cumple el formato indicado
        let patron = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+\.[a-zA-Z]{2,}$/;

        return patron.test(email);
    }

    console.log("Email original: javier.ferrer@iesmartinezm.es");
    console.log(validarEmail("javier.ferrer@iesmartinezm.es")); // true
    console.log("Email original: javier@iesmartinezm");
    console.log(validarEmail("javier@iesmartinezm"));           // false
    console.log("Email original: javier@@iesmartinezm.es");
    console.log(validarEmail("javier@@iesmartinezm.es"));       // false
    console.log("========================================");
}