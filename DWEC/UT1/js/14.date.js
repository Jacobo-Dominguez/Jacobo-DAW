"use strict";

{
    let fecha = new Date();

    console.log("Fecha actual:", fecha);
    console.log("new Date() crea una fecha con el momento actual.");

    let fecha2 = new Date("1979/05/30 14:30:00");

    console.log("\nFecha creada con String:", fecha2);
    console.log("Podemos crear una fecha pasando la fecha y hora como texto.");

    let fecha3 = new Date(1979, 4, 30, 14, 30, 0);

    console.log("\nFecha creada indicando los valores por separado:", fecha3);
    console.log("IMPORTANTE: el mes empieza en 0, por eso 4 significa mayo.");

    let fecha4 = new Date(1979, 4, 30);

    console.log("\nFecha creada indicando solo año, mes y día:", fecha4);
    console.log("La hora que no indicamos toma sus valores por defecto.");

    let fecha5 = new Date("1979/05/30 14:30:00.857");

    console.log("\nFecha con milisegundos:", fecha5);

    // Obtener información de una fecha

    console.log("\ngetDay() devuelve el día de la semana (0 domingo, 1 lunes... 6 sábado):");
    console.log(fecha.getDay());

    console.log("\ngetDate() devuelve el día del mes:");
    console.log(fecha.getDate());

    console.log("\ngetMonth() devuelve el mes empezando en 0 (0 enero, 11 diciembre):");
    console.log(fecha.getMonth());

    console.log("\ngetFullYear() devuelve el año completo:");
    console.log(fecha.getFullYear());

    console.log("\ngetYear() es un método antiguo y no recomendado. Devuelve el año contando desde 1900:");
    console.log(fecha.getYear());

    console.log("\ngetHours() devuelve la hora:");
    console.log(fecha.getHours());

    console.log("\ngetMinutes() devuelve los minutos:");
    console.log(fecha.getMinutes());

    console.log("\ngetSeconds() devuelve los segundos:");
    console.log(fecha.getSeconds());

    console.log("\ngetMilliseconds() devuelve los milisegundos:");
    console.log(fecha.getMilliseconds());

    console.log("\ngetTimezoneOffset() devuelve la diferencia entre la hora local y UTC en minutos:");
    console.log(fecha.getTimezoneOffset());

    console.log("\ngetTime() devuelve los milisegundos desde el 1 de enero de 1970:");
    console.log(fecha.getTime());


    // Modificar una fecha
    console.log("\nFecha5 antes de modificarla:", fecha5);

    fecha5.setMonth(11);
    console.log("\nsetMonth(11) cambia el mes a diciembre:");
    console.log(fecha5);

    fecha5.setDate(25);
    console.log("\nsetDate(25) cambia el día del mes al día 25:");
    console.log(fecha5);

    fecha5.setFullYear(2024);
    console.log("\nsetFullYear(2024) cambia el año a 2024:");
    console.log(fecha5);

    fecha5.setHours(12);
    console.log("\nsetHours(12) cambia la hora a las 12:");
    console.log(fecha5);

    fecha5.setMinutes(30);
    console.log("\nsetMinutes(30) cambia los minutos a 30:");
    console.log(fecha5);

    fecha5.setSeconds(0);
    console.log("\nsetSeconds(0) cambia los segundos a 0:");
    console.log(fecha5);

    fecha5.setMilliseconds(0);
    console.log("\nsetMilliseconds(0) cambia los milisegundos a 0:");
    console.log(fecha5);

    console.log("\nFecha5 después de todas las modificaciones:");
    console.log(fecha5);


    // Convertir fechas a String

    console.log("\ntoDateString() devuelve solamente la parte de la fecha en formato legible:");
    console.log(fecha5.toDateString());

    console.log("\ntoLocaleDateString() devuelve la fecha utilizando el formato local del navegador:");
    console.log(fecha5.toLocaleDateString());

    console.log("\ntoGMTString() devuelve la fecha en formato GMT. Es un método antiguo:");
    console.log(fecha5.toGMTString());

    console.log("\ntoUTCString() devuelve la fecha en formato UTC:");
    console.log(fecha5.toUTCString());
}