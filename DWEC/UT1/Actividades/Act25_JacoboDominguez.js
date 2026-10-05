"use strict"
{
    /*
    25. Programa una función que reciba un número y evalúe si es capicúa o no (que se lee igual en 
    un sentido que en otro), pe. miFuncion(2002) devolverá true. 
    */

    function esCapicua(numero){
        let numeroString = numero.toString();
        let numeroInvertido = numeroString.split("").reverse().join("");
        return numeroString === numeroInvertido;
    }

    console.log("Actividad 25: Programa una función que reciba un número y evalúe si es capicúa o no");
    console.log("Número: 2002");
    console.log("Resultado:", esCapicua(2002));
    console.log("========================================");
}
