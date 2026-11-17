"use strict"
{
    /*
    Realiza un programa que tenga una imagen de una bola de papel y una papelera vacía. 
    Cuando se arrastre la bola de papel a la papelera vacía, deberá cambiar la imagen de la 
    papelera vacía a una papelera llena
    */

    let bolaPapel = document.querySelector(".bolaPapel");
    let papelera = document.querySelector(".papelera");
    let imagenPapelera = papelera.querySelector("img");

    bolaPapel.addEventListener("dragstart", (evento)=>{
        console.log("dragstart");
    });

    papelera.addEventListener("dragover", (evento)=>{
        evento.preventDefault();
        console.log("dragover");
    });

    papelera.addEventListener("drop", (evento) => {
        evento.preventDefault();
        imagenPapelera.src = "./resources/PapeleraLlena.png"
        bolaPapel.style.display = "none";
        console.log("drop");
    });
}
