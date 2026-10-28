"use strict"
{
    // Crear un comentario
    let comentario = document.createComment("Esto es un comentario");
    // Crear un nodo de texto
    let nodoTexto = document.createTextNode("Esto es un nodo de texto");
    // Clonar nodos
    let otroNodoTexto = nodoTexto.cloneNode();

    comentario.isConnected?console.log("esta conectado"):console.log("no esta conectado");
    nodoTexto.isConnected?console.log("esta conectado"):console.log("no esta conectado");

    let nuevoDiv = document.createElement("div");
    nuevoDiv.textContent = "Nuevo div";

    let nuevoDiv2 = document.createElement("div");
    nuevoDiv2.textContent = "Nuevo div 2";
    nuevoDiv.append(nuevoDiv2);
    console.log(nuevoDiv);

    let nuevoDiv3 = nuevoDiv.cloneNode(true);
    console.log(nuevoDiv3);

    nuevoDiv.textContent = "otro texto";
    console.log(nuevoDiv);
    console.log(nuevoDiv3);

}