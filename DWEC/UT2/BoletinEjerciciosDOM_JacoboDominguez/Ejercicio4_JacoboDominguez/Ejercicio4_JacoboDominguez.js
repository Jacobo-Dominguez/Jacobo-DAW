"use strict"
{
    /*
    Realiza un programa que tenga 3 elementos <p> y al hacer salir el puntero del ratón 
    sobre ellos desaparezcan (se oculten) y al hacer doble clic (los elimine del DOM). 
    También deberá tener un botón “Reaparecer” que hará que aparezcan todos los 
    elementos desaparecidos (pero no los eliminados)
    */


    let contenedor = document.querySelector(".contenedor");

    // Creamos los 3 párrafos
    for (let i = 1; i <= 3; i++) {
        let parrafo = document.createElement("p");
        parrafo.textContent = `Párrafo ${i}`;

        // Al salir el ratón, lo ocultamos
        parrafo.addEventListener("mouseout", () => {
            parrafo.classList.add("oculto");
        });

        // Al hacer doble clic, lo eliminamos del DOM
        parrafo.addEventListener("dblclick", () => {
            parrafo.remove();
        });

        contenedor.appendChild(parrafo);
    }

    // Creamos el botón "Reaparecer" dinámicamente
    let botonReaparecer = document.createElement("button");
    botonReaparecer.textContent = "Reaparecer";

    botonReaparecer.addEventListener("click", () => {
        let ocultos = document.querySelectorAll("p.oculto");
        ocultos.forEach((parrafo) => {
            parrafo.classList.remove("oculto");
        });
    });

    contenedor.appendChild(botonReaparecer);

    // let parrafos = document.querySelectorAll("p");
    // let botonReaparecer = document.querySelector(".btnReaparecer");

    // parrafos.forEach((parrafo) => {
    //     parrafo.addEventListener("mouseout", () => {
    //         parrafo.classList.add("oculto");
    //     });

    //     parrafo.addEventListener("dblclick", () => {
    //         parrafo.remove();
    //     });
    // });

    // botonReaparecer.addEventListener("click", () => {
    //     let ocultos = document.querySelectorAll("p.oculto");
    //     ocultos.forEach((parrafo) => {
    //         parrafo.classList.remove("oculto");
    //     });
    // });



}