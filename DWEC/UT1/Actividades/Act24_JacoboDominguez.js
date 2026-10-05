"use strict"
{
    /*
    24. Programa  una  función  que  elimine  cierto  patrón  de  caracteres  de  un  texto  dado,  pe. 
    miFuncion("xyz1, xyz2, xyz3, xyz4 y xyz5", "xyz") devolverá  "1, 2, 3, 4 y 5. 
    */

    function eliminarPatron(texto, patron) {
        let resultado = texto.split(patron).join("");
        return resultado;
    }

    console.log("Actividad 24: Programa una función que elimine cierto patrón de caracteres de un texto dado");
    console.log("Texto: xyz1, xyz2, xyz3, xyz4 y xyz5");
    console.log("Patrón a eliminar: xyz");
    console.log("Resultado:", eliminarPatron("xyz1, xyz2, xyz3, xyz4 y xyz5", "xyz"));
    console.log("========================================");
}
