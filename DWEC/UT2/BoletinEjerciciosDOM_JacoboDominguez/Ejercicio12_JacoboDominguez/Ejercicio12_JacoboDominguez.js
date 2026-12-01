"use strict"
{
    /*
    12. Realiza un formulario que tenga dos campos de texto. Deberá validar antes de enviarse
    si uno de los campos es un anagrama del otro y enviarse solo si lo es. Se ignorarán
    mayúsculas, minúsculas y espacios.
    Para más información sobre que es un anagrama https://es.wikipedia.org/wiki/Anagrama
    */

    let formulario = document.getElementById("formulario");
    let palabra1 = document.getElementById("palabra1");
    let palabra2 = document.getElementById("palabra2");

    formulario.addEventListener("submit", function (e) {
        let valorPalabra1 = palabra1.value.trim().toLowerCase();
        let valorPalabra2 = palabra2.value.trim().toLowerCase();

        let esAnagrama = function (palabra1, palabra2) {
            let palabra1Ordenada = palabra1.split("").sort().join("");
            let palabra2Ordenada = palabra2.split("").sort().join("");
            return palabra1Ordenada === palabra2Ordenada;
        };

        if (esAnagrama(valorPalabra1, valorPalabra2)) {
            formulario.submit();
        } else {
            alert("Las palabras no son anagramas");
            e.preventDefault();
        }
    });

}