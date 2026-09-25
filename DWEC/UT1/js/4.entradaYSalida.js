"use strict"
{   
    console.time("ya");
    let a = [[1,2,3], [4,5,6]];
    console.log("Hola");
    console.log(a);

    console.table(a);
    console.timeEnd("ya");

    // alert("Mensaje" + " que puedo " + "concatenar");

    // let respuesta = confirm("¿Quieres cancelar tu suscripcion?");
    // console.log(respuesta);

    let otraRespuesta = prompt("¿Como te llamas?", "Introduce tu nombre");
    console.log(otraRespuesta);
    console.log(typeof otraRespuesta);
    /*
        si escape --> null
        si acepto sin escribir --> cadena vacia
        si cancelo --> null
        si aceptar con datos --> string
    */

    let valorNumerico = parseInt(otraRespuesta);
    if (valorNumerico != NaN){
        console.log(valorNumerico);
    }

}   