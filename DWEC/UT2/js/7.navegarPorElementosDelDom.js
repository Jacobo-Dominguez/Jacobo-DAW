"use strict"
{
    /*
    PARA NAVEGAR POR ELEMENTOS
    children : devuelve un array de HTMLCollection con los elementos hijo del elemento en cuestión
    parentElement : devuelve el elemento padre o null si no tiene 
    firstElementChild = children[0] = primer hijo
    lastElementChild = children[ultimo]  = children[children.length-1] = último hijo
    previousElementSibling : devuelve el elemento hermano previo (null si no tiene)
    nextElementSibling : devuelve el siguiente elemento hermano (null si no tiene) 
    */

    console.log(document.body.children);
    console.log(document.body.children.length);
    console.log("=========")
    for(let elemento of document.body.children){
        console.log(elemento);
    }
    console.log("=========")
    console.log(document.body.parentElement);
}