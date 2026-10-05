"use strict"
{
    /*
    23. Programa una función que valide si una palabra o frase dada, es un palíndromo (que se lee 
    igual en un sentido que en otro), pe. mifuncion("Salas") devolverá true. 
    */
    
    function esPalindromo(cadena) {
        // Eliminar espacios y convertir a minúsculas
        cadena = cadena.replace(/\s/g, '').toLowerCase();
        // Invertir la cadena
        let cadenaInvertida = cadena.split('').reverse().join('');
        // Comparar con la cadena original
        return cadena === cadenaInvertida;
    }

    console.log("Actividad 23: Programa una función que valide si una palabra o frase dada, es un palíndromo");
    console.log("Palabra: Salas");
    console.log("Resultado:", esPalindromo("Salas"));
    console.log("========================================");
}
