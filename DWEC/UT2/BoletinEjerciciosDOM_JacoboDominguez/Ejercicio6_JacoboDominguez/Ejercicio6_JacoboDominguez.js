"use strict"
{
    /*
    Realiza un programa con dos botones “Comenzar Saludos” y “Parar Saludos”. Al hacer
    click en “Comenzar Saludos”, lance un setInterval que cada 5 segundos muestra un
    “alert” con “Hola”. El botón “Parar Saludos” parará esa secuencia.
    
    Los 2 botones tienen que crearse y añadirse al DOM desde JS no desde HTML
    */


    let contador;

    let botonComenzar = document.createElement("button");
    botonComenzar.textContent = "Comenzar saludos";
    document.body.appendChild(botonComenzar)

    let botonParar = document.createElement("button");
    botonParar.textContent = "Parar saludos";
    document.body.appendChild(botonParar);

    botonComenzar.addEventListener("click", () => {
        contador = setInterval(() => {
            alert("Hola")
        }, 5000)
    });

    botonParar.addEventListener("click", () => {
        clearInterval(contador)
    });

}