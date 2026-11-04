"use strict"
{
    /*
    LOS NODOS REALMENTE NO SE ELIMINAN, SINO QUE SE DESCONECTAN DEL DOM
    A partir de la página 20.
    remove ()
    removeChild (nodoHijo)
    replaceChild(nodoNuevo,nodoAntiguo)
    */

    let miElemento = document.querySelector("#idH3");
    miElemento.remove();

    let miElemento2 = document.querySelector("#idCoches");
    let hijosEliminados = miElemento2.removeChild(miElemento2.children[0]);

    console.log(miElemento2.children[0]);
    miElemento2.replaceChild(hijosEliminados, miElemento2.children[0]);

    
}