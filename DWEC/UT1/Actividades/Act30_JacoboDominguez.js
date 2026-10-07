"use strict"
{
    /*
    30. Programa una función para saber la edad de una persona, sabiendo la fecha de nacimiento. 
    */

    console.log("Actividad 30: Programa una función para saber la edad de una persona, sabiendo la fecha de nacimiento");

    function calcularEdad(fechaNacimiento) {
        let nacimiento = new Date(fechaNacimiento);
        let hoy = new Date();

        // Calculamos la diferencia de años
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        
        // Comprobamos si todavía no ha cumplido años este año
        let mesActual = hoy.getMonth();
        let mesNacimiento = nacimiento.getMonth();

        let diaActual = hoy.getDate();
        let diaNacimiento = nacimiento.getDate();

        if (mesActual < mesNacimiento ||
            (mesActual === mesNacimiento && diaActual < diaNacimiento)) {
            edad--;
        }
        return edad;
    }
    let fecha = prompt("Introduce tu fecha de nacimiento (AAAA-MM-DD):");
    let edad = calcularEdad(fecha);
    console.log("Tienes", edad, "años.");
    
    console.log("========================================");
}
