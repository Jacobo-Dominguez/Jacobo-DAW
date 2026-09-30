"use strict"
{
    /*
    19. Programa una función que dada una String te devuelva un Array de textos separados por
    cierto carácter, pe. miFuncion('hola que tal', ' ') devolverá ['hola', 'que', 'tal']*/

    function separarTexto(cadena, separador) {
        return cadena.split(separador);
    }
    
    console.log("Actividad 19: Crea una función que dada una String te devuelva un Array de textos separados por cierto carácter");
    console.log("Array de textos:", separarTexto("hola que tal", " "));
    console.log("========================================");
}