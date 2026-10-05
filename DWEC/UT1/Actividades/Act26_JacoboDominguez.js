"use strict"
{
    /*
    26. Comprueba que una cadena empieza con las letras “m” o “d” y además termina con las letras 
    “a” o “o”. Realiza el ejercicio con funciones de cadena y con expresiones regulares.
    */

    function empiezaConMoDYTerminaConAo(cadena) {
        // Comprobación con funciones de cadena
        let empiezaCon = cadena.startsWith("m") || cadena.startsWith("d");
        let terminaCon = cadena.endsWith("a") || cadena.endsWith("o");
        return empiezaCon && terminaCon;
    }

    // Comprobación con expresiones regulares
    function empiezaConMoDYTerminaConAoExpRegulares(cadena) {
        let regex = /^(m|d).*[ao]$/;
        return regex.test(cadena);
    }

    console.log("Actividad 26: Comprueba que una cadena empieza con las letras “m” o “d” y además termina con las letras “a” o “o”");
    console.log("Cadena: mHola");
    console.log("Resultado (funciones de cadena):", empiezaConMoDYTerminaConAo("mHola"));
    console.log("Resultado (expresiones regulares):", empiezaConMoDYTerminaConAoExpRegulares("mHola"));
    console.log("========================================");
}
