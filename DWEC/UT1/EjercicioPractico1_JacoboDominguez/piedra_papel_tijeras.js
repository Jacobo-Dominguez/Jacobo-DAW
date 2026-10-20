"use strict"
{
    /* EL programa solicita el nombre a los jugadores, deben ser validos 
    (solo letras, sin numeros ni simbolos). La primera letra debe ser mayuscula
    si no es correcto se volvera a solicitar hasta que sea valido
    */
    function validarNombre(nombre) {
        const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/;
        return regex.test(nombre);
    }

    let jugador1 = prompt("Introduce el nombre del jugador 1: ")
    do {
        jugador1 = prompt("Introduce el nombre del jugador 1: ")
    } while (validarNombre(jugador1));

    let jugador2 = prompt("Introduce el nombre del jugador 2: ")
    do {
        jugador2 = prompt("Introduce el nombre del jugador 2: ")
    } while (validarNombre(jugador2));

    /* El programa solicita la jugada a cada jugador. Solo son validas las
    jugadas "P", "R" y "S". Si introduce
    otra cosa se lo volvera a pedir hasta que sea correcta. */
    
    function validarJugada(jugada) {
        if (jugada == "R" || jugada == "P" || jugada == "S") {
            return false;
        }
        return true;
    }

    let jugada1;
    do {
        jugada1 = prompt("Introduce la jugada del jugador 1: ")
    } while (validarJugada(jugada1));

    let jugada2;
    do {
        jugada2 = prompt("Introduce la jugada del jugador 2: ")
    } while (validarJugada(jugada2));

    /**
     * Tras cada turno muestar una alerta con numero de jugadas realizada hasta el momento
     * Eleccion jugador 1 y 2 
     * Jugador ganador del turno o empate
     * Puntuacion acumulada al momento
     */

    let turno = 0;
    let punt1 = 0;
    let punt2 = 0;

    while (punt1 < 3 && punt2 < 3) {
        turno++;
        let jugada1 = prompt("Introduce la jugada del jugador 1: ")
        do {
            jugada1 = prompt("Introduce la jugada del jugador 1: ")
        } while (validarJugada(jugada1));

        let jugada2 = prompt("Introduce la jugada del jugador 2: ")
        do {
            jugada2 = prompt("Introduce la jugada del jugador 2: ")
        } while (validarJugada(jugada2));

        if (jugada1 === jugada2) {
            alert("Empate")
        } else if (jugada1 === "R" && jugada2 === "S") {
            punt1++
            alert("Gana jugador 1")
        } else if (jugada1 === "S" && jugada2 === "P") {
            punt1++
            alert("Gana jugador 1")
        } else if (jugada1 === "P" && jugada2 === "R") {
            punt1++
            alert("Gana jugador 1")
        } else if (jugada1 === "R" && jugada2 === "S") {
            punt2++
            alert("Gana jugador 2")
        } else if (jugada1 === "S" && jugada2 === "P") {
            punt2++
            alert("Gana jugador 2")
        }else if (jugada1 === "P" && jugada2 === "R") {
            punt2++
            alert("Gana jugador 2")
        }
    }

    /**
     * Al finalizar el juego muestra con alert final con:
     * numero total de jugadas realizadas
     * numero de jugadas ganadas por el jugador 1
     * numero de jugadas ganadas por el jugador 2
     * numero de jugadas que terminan en empate
     * jugador ganador de la partida
     */

    function mostrarAlertFinal(punt1, punt2) {
        let mensaje = "Jugadas realizadas: " + turno + "\n"
        mensaje += "Jugadas ganadas por el jugador 1: " + punt1 + "\n"
        mensaje += "Jugadas ganadas por el jugador 2: " + punt2 + "\n"
        mensaje += "Jugadas que terminan en empate: " + (turno - punt1 - punt2) + "\n"
        if (punt1 > punt2) {
            mensaje += "Jugador ganador: " + jugador1 + "\n"
        } else {
            mensaje += "Jugador ganador: " + jugador2 + "\n"
        }
        alert(mensaje)
    }
    mostrarAlertFinal(punt1, punt2);
}