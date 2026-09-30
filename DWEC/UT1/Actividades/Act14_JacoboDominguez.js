"use strict"
{
    /*
    14. Programa una función que devuelva el monto final después de aplicar un descuento a una
    cantidad dada, pe. miFuncion(1000, 20) devolverá 800
    */

    function aplicarDescuento(cantidad, descuento){
        let montoFinal = cantidad - (cantidad * (descuento /100));
        console.log("El monto final después de aplicar un descuento del " + descuento + "% a la cantidad de " + cantidad + " es: " + montoFinal);
    }


    console.log("Actividad 14: Programa una función que devuelva el monto final después de aplicar un descuento a una cantidad dada");
    aplicarDescuento(1000, 20);
    console.log("========================================");
}