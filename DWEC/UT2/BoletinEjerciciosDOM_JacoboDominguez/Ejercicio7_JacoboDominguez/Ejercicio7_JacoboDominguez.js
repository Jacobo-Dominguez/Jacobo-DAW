"use strict"
{
    /*
    Realiza un programa que cuando se presione una tecla, calcule cuántos DNIs de 4 cifras
    (del 0001 al 9999) tienen esa letra y te mostrará los DNIs y sus letras en un elemento
    HTML(Ejemplo un <p> y una lista desplegable) .
    */

    const letras = "TRWAGMYFPDXBNJZSQVHLCKE";

    let input = document.getElementById("letra");
    let resultado = document.getElementById("resultado");
    let lista = document.getElementById("lista");

    input.addEventListener("keyup", function () {
        let letraIntroducida = input.value.toUpperCase();
        lista.innerHTML = "";
        let contador = 0;
        if (letraIntroducida.length == 1 && letras.includes(letraIntroducida)) {
            for (let i = 1; i <= 9999; i++) {
                let letraDNI = letras[i % 23];
                if (letraDNI == letraIntroducida) {
                    let numeroDNI = i.toString().padStart(4, "0");
                    let dniCompleto = numeroDNI + letraDNI;
                    let opcion = document.createElement("option");
                    opcion.text = dniCompleto;
                    lista.appendChild(opcion);
                    contador++;
                }
            }
            resultado.textContent = "Se han encontrado " + contador + " DNIs con la letra " + letraIntroducida;
        } else {
            resultado.textContent = "Introduce una letra válida del DNI.";
        }
    });
}