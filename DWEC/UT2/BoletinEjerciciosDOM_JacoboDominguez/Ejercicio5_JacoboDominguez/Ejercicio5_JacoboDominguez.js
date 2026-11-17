"use strict"
{
    /*
    Realiza un programa que mediante eventos y el uso del objeto event, te muestre en todo
    momento la posición actual del ratón en pantalla.
    Para mostrarlo modificaremos de forma dinámica un elemento HTML (Ejemplo, un <p>) que
    nos muestre la posición actual del ratón.
    */

    let parrafoPosicion = document.querySelector(".posicion");

    window.addEventListener("mousemove", (evento) => {
        let x = evento.clientX;
        let y = evento.clientX;

        parrafoPosicion.textContent = `Posicion del raton X: ${x} Y: ${y}: `
    });

}