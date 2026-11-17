"use strict"
{
    /*
    Realiza un programa que cuando se pulse un botón con el texto “Nuevo número”,
    añada un elemento con un número aleatorio a una lista desordenada (elemento UL). 

    Ademas crea otro boton que borre elementos de la lista de uno en uno, desde el ultimo al primero. 
    Cada click elimina un elemento. El numero aleatorio debe estar entre 1 y 100.
    */

    let botonNuevo = document.querySelector("#idNuevoNumero");
    let botonBorrar = document.querySelector("#idBorrarNumero");
    let lista = document.querySelector("#idListaNumeros");

    botonNuevo.addEventListener("click", function() {
        let numeroAleatorio = Math.floor(Math.random() * 100) + 1;
        let nuevoElemento = document.createElement("li");
        nuevoElemento.textContent = numeroAleatorio;
        lista.append(nuevoElemento);
    });

    botonBorrar.addEventListener("click", function() {
        if (lista.lastElementChild != null) {
            lista.lastElementChild.remove();
        }
    });
}