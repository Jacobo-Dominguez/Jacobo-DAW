"use strict"
{
    /* 
    3. Dado un hora en horas, minutos, segundos, indicar la hora que sera pasado 1 segundo
    */

    console.log("========================================");
    console.log("Actividad 3: Dada una hora en horas, minutos y segundos, indicar qué hora será pasado un segundo.");

    let horas = 0;
    let minutos = 0;
    let segundos = 0;

    horas = parseInt(prompt("Introduce una hora: ", 0));
    minutos = parseInt(prompt("Introduce los minutos: 1", 0));
    segundos = parseInt(prompt("Introduce los segundos: ", 0));

    console.log(`La hora introducida es: ${horas}:${minutos}:${segundos}`);

    if (minutos == 59) {
        if (segundos == 59) {
            horas = Number(horas + 1)
            minutos = "00";
            segundos = "00";
        }
    } else {
        segundos += 1;
    }

    let horaFinal = `${horas}:${minutos}:${segundos}`;

    console.log(`La hora pasados un segundo sera: ${horaFinal}`);

    console.log("========================================")
}
