"use strict"
{
    /*
    39. Programa  una  función  que  dado  un  array  de  elementos,  elimine  los  duplicados,  pe.e  mi 
    Funcion (“x”,10,”x”,2,”10,10, true,true) devolverá [“x”,10,2,”10”,true] 
    */

    function eliminarDuplicados(array) {
        let arraySinDuplicados = [...new Set(array)];
        return arraySinDuplicados;
    }

    console.log("Actividad 39. Programa  una  función  que  dado  un  array  de  elementos,  elimine  los  duplicados");
    let numeros = ["x", 10, "x", 2, "10", 10, true, true];
    console.log("Array original:", numeros);
    console.log("Array sin duplicados:", eliminarDuplicados(numeros));
    console.log("========================================");
}