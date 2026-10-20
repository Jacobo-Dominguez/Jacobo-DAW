"use strict";
{
    // ============================================================
    // CRITERIO: Funciones flecha (arrow functions) -> 1p
    // ============================================================

    // Valida nombre: solo letras (incluyendo acentos/ñ), primera letra mayúscula
    const validarNombre = (nombre) => {
        if (nombre === null || nombre.trim() === '') return false;
        const regex = /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]*$/;
        return regex.test(nombre);
    };

    // Valida jugada: solo R, P o S (mayúsculas)
    const validarJugada = (jugada) => {
        return jugada === 'R' || jugada === 'P' || jugada === 'S';
    };

    // Determina el ganador de una ronda usando if/else
    const quienGana = (j1, j2) => {
        if (j1 === j2) {
            return 'empate';
        } else if (j1 === 'R' && j2 === 'S') {
            return 'jugador1'; // Piedra gana a Tijeras
        } else if (j1 === 'P' && j2 === 'R') {
            return 'jugador1'; // Papel gana a Piedra
        } else if (j1 === 'S' && j2 === 'P') {
            return 'jugador1'; // Tijeras gana a Papel
        } else {
            return 'jugador2'; // Si no es empate y J1 no gana, entonces J2 gana
        }
    };

    // ---------- SOLICITUD DE NOMBRES ----------
    let jugador1;
    do {
        jugador1 = prompt("Introduce el nombre del Jugador 1:");
    } while (!validarNombre(jugador1));

    let jugador2;
    do {
        jugador2 = prompt("Introduce el nombre del Jugador 2:");
    } while (!validarNombre(jugador2));

    // ---------- CONTADORES ----------
    let turno = 0;
    let punt1 = 0;
    let punt2 = 0;
    let empates = 0;

    // ---------- BUCLE PRINCIPAL: mejor de 5 ----------
    while (punt1 < 3 && punt2 < 3) {
        turno++;

        // Pedir jugada válida al Jugador 1
        let jugada1;
        do {
            jugada1 = prompt(`${jugador1}, introduce tu jugada (R, P, S):`);
            if (jugada1 !== null) jugada1 = jugada1.toUpperCase().trim();
        } while (!validarJugada(jugada1));

        // Pedir jugada válida al Jugador 2
        let jugada2;
        do {
            jugada2 = prompt(`${jugador2}, introduce tu jugada (R, P, S):`);
            if (jugada2 !== null) jugada2 = jugada2.toUpperCase().trim();
        } while (!validarJugada(jugada2));

        // Evaluar ronda
        const resultado = quienGana(jugada1, jugada2);
        let mensajeGanador;

        if (resultado === 'empate') {
            empates++;
            mensajeGanador = 'Empate';
        } else if (resultado === 'jugador1') {
            punt1++;
            mensajeGanador = `Gana ${jugador1}`;
        } else {
            punt2++;
            mensajeGanador = `Gana ${jugador2}`;
        }

        // ---------- ALERTA DESPUÉS DE CADA TURNO ----------
        alert(
            `--- RESUMEN DE JUGADA ${turno} ---\n\n` +
            `Elección de ${jugador1}: ${jugada1}\n` +
            `Elección de ${jugador2}: ${jugada2}\n` +
            `Resultado: ${mensajeGanador}\n\n` +
            `Puntuación acumulada:\n` +
            `  ${jugador1}: ${punt1}\n` +
            `  ${jugador2}: ${punt2}`
        );
    }

    // ---------- ALERTA FINAL ----------
    const ganadorFinal = punt1 === 3 ? jugador1 : jugador2;

    alert(
        `--- FIN DE LA PARTIDA ---\n\n` +
        `Número total de jugadas realizadas: ${turno}\n` +
        `Número de jugadas ganadas por ${jugador1}: ${punt1}\n` +
        `Número de jugadas ganadas por ${jugador2}: ${punt2}\n` +
        `Número de jugadas que terminaron en empate: ${empates}\n\n` +
        `¡${ganadorFinal} ha ganado la partida!`
    );
}