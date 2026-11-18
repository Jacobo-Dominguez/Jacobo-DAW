"use strict"
{
    /*
    Realiza un programa que al hacer doble click en la pantalla del navegador, cambie el
    fondo a un color aleatorio
    */
    function numeroAleatorio() {
        return Math.floor(Math.random() * 256);
    }

    function colorAleatorio() {
        return "rgb(" + numeroAleatorio() + "," + numeroAleatorio() + "," + numeroAleatorio() + ")";
    }

    window.addEventListener("dblclick", (evento) => {
        document.body.style.background = colorAleatorio();
    });

}