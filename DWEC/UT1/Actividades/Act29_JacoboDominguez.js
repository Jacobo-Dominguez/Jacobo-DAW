"use strict"
{
    /*
    29. Programa  una  función  para  convertir  números  de  base  binaria  a  decimal  y  viceversa,  pe. 
    miFuncion(100,2) devolverá 4 base 10 
    */

    console.log("Actividad 29: Programa una función para convertir números de base binaria a decimal y viceversa");

    function miFuncion(numero, base) {
        // De binario a decimal
        if (base === 2) {
            return parseInt(numero, 2);
        }
        // De decimal a binario
        if (base === 10) {
            return Number(numero).toString(2);
        }
        // Si no se introduce una base válida
        return "La base debe ser 2 o 10";
    }
    // Binario -> Decimal
    console.log(miFuncion(100, 2)); // Resultado: 4

    // Decimal -> Binario
    console.log(miFuncion(4, 10)); // Resultado: "100"
    console.log("========================================");
}
