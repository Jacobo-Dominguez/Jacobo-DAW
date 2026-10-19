"use strict"
{
    /*
    40. Programa una función para devolver la edad de una persona dada su fecha de nacimiento en 
    este formato dd/mm/aaa. 
    */

    function calcularEdad(fechaNacimiento) {
        // Separamos el día, el mes y el año usando la barra.
        let partes = fechaNacimiento.split("/");
        let dia = Number(partes[0]);
        let mes = Number(partes[1]);
        let anio = Number(partes[2]);

        // Creamos la fecha de nacimiento.
        // El mes se resta en 1 porque JavaScript empieza enero en 0.
        let nacimiento = new Date(anio, mes - 1, dia);
        let fechaActual = new Date();

        console.log("Fecha de nacimiento interpretada:", nacimiento);
        console.log("Fecha actual:", fechaActual);

        // Calculamos la diferencia entre los años.
        let edad = fechaActual.getFullYear() - nacimiento.getFullYear();

        // Si todavía no ha cumplido años este año, restamos uno.
        if (
            fechaActual.getMonth() < nacimiento.getMonth() ||
            (fechaActual.getMonth() === nacimiento.getMonth() &&
            fechaActual.getDate() < nacimiento.getDate())
        ) {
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