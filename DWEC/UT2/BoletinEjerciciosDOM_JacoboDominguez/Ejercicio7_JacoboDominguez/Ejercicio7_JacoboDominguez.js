"use strict"
{
    /*
    Realiza un programa que cuando se presione una tecla, calcule cuántos DNIs de 4 cifras
    (del 0001 al 9999) tienen esa letra y te mostrará los DNIs y sus letras en un elemento
    HTML(Ejemplo un <p> y una lista desplegable) .
    */

    let letras = "TRWAGMYFPDXBNJZSQVHLCKE";

    let input = document.getElementById("letra");
    let resultado = document.getElementById("resultado");
    let lista = document.getElementById("lista");

    input.addEventListener("keyup", function () {
        let letra = input.value.toUpperCase();
        let contador = 0;
        lista.innerHTML = "";
        for (let i = 1; i <= 9999; i++) {
            if (letras[i % 23] == letra) {
                let dni = i.toString().padStart(4, "0") + letra;
                lista.innerHTML += "<option>" + dni + "</option>";
                contador++;
            }
        }
        resultado.innerHTML = "DNIs encontrados: " + contador;
    });
}