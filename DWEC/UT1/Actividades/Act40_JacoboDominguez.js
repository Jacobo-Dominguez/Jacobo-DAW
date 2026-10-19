"use strict"
{
    /*
    40. Programa una función para devolver la edad de una persona dada su fecha de nacimiento en 
    este formato dd/mm/aaa. 
    */

    function calcularEdad(fechaNacimiento) {
        // Parsear manualmente el formato dd/mm/yyyy
        const partes = fechaNacimiento.split("/");
        const dia = parseInt(partes[0], 10);
        const mes = parseInt(partes[1], 10) - 1; // Los meses van de 0 a 11
        const anio = parseInt(partes[2], 10);

        const fechaNac = new Date(anio, mes, dia);

        // Validar que la fecha sea correcta
        if (isNaN(fechaNac.getTime())) {
            return "Fecha inválida";
        }

        const fechaActual = new Date();
        let edad = fechaActual.getFullYear() - fechaNac.getFullYear();

        // Ajustar si aún no ha llegado el mes/día del cumpleaños este año
        const mesActual = fechaActual.getMonth();
        const diaActual = fechaActual.getDate();
        const mesNac = fechaNac.getMonth();
        const diaNac = fechaNac.getDate();

        if (mesActual < mesNac || (mesActual === mesNac && diaActual < diaNac)) {
            edad--;
        }

        return edad;
    }

    let fechaNacimiento = "16/10/1998";
    console.log("Actividad 40. Programa una función para devolver la edad de una persona dada su fecha de nacimiento en este formato dd/mm/aaa");
    console.log("Fecha de nacimiento: ", fechaNacimiento);
    console.log("Edad: ", calcularEdad(fechaNacimiento));
    console.log("========================================");
}