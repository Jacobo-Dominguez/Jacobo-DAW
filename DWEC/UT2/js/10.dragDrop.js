"use strict"
{
    let cajaRoja = document.querySelector(".cajaRoja");
    let cajaAzul = document.querySelector(".cajaAzul");
    let contenedor = document.querySelector(".contenedor");

    let cajaArrastrada = 0;

    cajaRoja.addEventListener("dragstart", function (evento) {
        console.log("dragstart");
        cajaArrastrada = evento.target;
    });

    cajaAzul.addEventListener("dragstart", (evento) => {
        console.log("dragstart");
        cajaArrastrada = evento.target
    });

    cajaRoja.addEventListener("drag", (evento) => {
        console.log("drag");
    });

    cajaAzul.addEventListener("drag", (evento) => {
        console.log("drag");
    });

    cajaRoja.addEventListener("dragend", (evento) => {
        console.log("dragend");
    });

    cajaAzul.addEventListener("dragend", (evento) => {
        console.log("dragend");
    });

    contenedor.addEventListener("dragenter", (evento) => {
        console.log("dragenter");
    });


    contenedor.addEventListener("dragover", (evento) => {
        evento.preventDefault();
        console.log("dragover");
    });

    contenedor.addEventListener("drop", (evento) => {
        console.log("drop");
        contenedor.insertAdjacentElement("afterbegin", cajaArrastrada);
        // * Esto hace que se pongan uno debajo de otra pero lo queremos encima
        // contenedor.appendChild(cajaArrastrada);
        if(contenedor.children.length === 2){
            let miH1 = document.createElement("h1");
            miH1.textContent = "!Has terminado¡";
            contenedor.insertAdjacentElement("beforeend", miH1);
        }
    });
}