"use strict"
{
    /*
    31.  Programa una función que dada una fecha válida determine cuantos años han pasado hasta 
    el día de hoy, pe. miFuncion(new Date(1984,4,23)) o miFuncion (“01/12/2010”)  
    */

    console.log("========================================");
    console.log("Actividad 31: Programa una función que dada una fecha válida determine cuantos años han pasado hasta el día de hoy");

    function calcularAnosDesde(fecha) {
        const fechaHoy = new Date(); // Fecha actual
        const tiempo = fechaHoy - fecha; // Diferencia en milisegundos
        const anos = tiempo / (1000 * 60 * 60 * 24 * 365.25);  // 1000 milisegundos, 60 segundos, 60 minutos, 24 horas, 365.25 días por año
        return Math.floor(anos); // Redondea al entero inferior
    }

    const fecha1 = new Date(1984, 4, 23);
    const fecha2 = new Date(2010, 11, 1);

    console.log("Desde 1984 hasta hoy han pasado: ", calcularAnosDesde(fecha1), "años");
    console.log("Desde 2010 hasta hoy han pasado: ", calcularAnosDesde(fecha2), "años");

    console.log("========================================");
}