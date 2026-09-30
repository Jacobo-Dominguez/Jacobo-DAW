"use strict"
{
    /*
    20. Programa una función que repita un texto X veces, pe. miFuncion('Hola Mundo', 3) devolverá
    Hola Mundo Hola Mundo Hola Mundo.*/

    function repetirTexto(texto, veces) {
        let resultado = "";
        for (let i = 0; i < veces; i++) {
            resultado += texto + " ";
        }
        return resultado.trim();
    }

    console.log("Actividad 20: Crea una función que repita un texto X veces");
    console.log(repetirTexto("Hola Mundo", 3));
    console.log("========================================");

}