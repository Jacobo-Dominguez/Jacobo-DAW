"use strict"
{
    /*
    A partir del html anterior, crea una página web tal que:
        - Cuando el usuario introduce un número N en el input text y hace clic en el botón Crear
            Botones, se crearán N botones en medio de los botones Crear Botones y Reiniciar (ver
            video adjunto). [2p]
        - Cada botón tendrá un texto rgb (aleatorio, aleatorio, aleatorio). Recuerda que cada
            número aleatorio deberá estar entre 0 y 255, ambos incluidos. [1p]
        - El color de fondo de cada botón creado será el que indique su propio color rgb. [1p]
        - Si el usuario introduce otro número M en el input text y hace nuevamente clic en el
            botón Crear Botones, se crearán M nuevos botones que se añadirán antes de los N
            botones previos que ya pudieran existir. [1,5p]
        - El texto de estos nuevos botones será se calculará igual forma que los anteriores y el
            color de fondo será, igualmente, el que indique su propio color rgb. [0,5]
        - Al hacer clic en cualquiera de los botones generados, el color de fondo de la página
            web cambiará al color que indica el rgb del color cliqueado. [2p]
        - Al hacer clic en el botón Reiniciar, todos los botones creados durante la ejecución
            desaparecerán y el color de fondo cambiará a un color aleatorio
    */

    let nButtons = document.getElementById("nButtons");
    let createButtons = document.querySelector(".createButtons");
    let reset = document.querySelector(".reset");

    createButtons.addEventListener("click", () => {
        let n = parseInt(nButtons.value);
        for (let i = 0; i < n; i++) {
            let button = document.createElement("button");
            button.textContent = "rgb(" + Math.floor(Math.random() * 256) + ", " + Math.floor(Math.random() * 256) + ", " + Math.floor(Math.random() * 256) + ")";
            button.style.backgroundColor = button.textContent;
            button.classList.add("generated-button");
            button.addEventListener("click", () => {
                document.body.style.backgroundColor = button.textContent;
            });
            document.body.insertBefore(button, createButtons.nextSibling);
        }
    });

    reset.addEventListener("click", () => {
        const botonesCreados = document.querySelectorAll(".generated-button");
        botonesCreados.forEach((boton) => boton.remove());
        document.body.style.backgroundColor = "rgb(" + Math.floor(Math.random() * 256) + ", " + Math.floor(Math.random() * 256) + ", " + Math.floor(Math.random() * 256) + ")";
    });


}