"use strict"
{

    localStorage.setItem("nombre", "Jacinta");
    localStorage.setItem("nombre", "Felipe");
    console.log(localStorage.getItem("nombre"));
    console.log(localStorage.getItem("nombreQueNoExiste"));
    //localStorage.removeItem("nombre");
    console.log(localStorage.getItem("nombre"));
    //localStorage.removeItem("nombreQueNoExiste");
    localStorage.setItem("apellidos", "El Hermoso");
    //localStorage.clear();

    sessionStorage.setItem("color", "blanco");
    sessionStorage.setItem("tamaño", "pequeño");

    console.log(sessionStorage.getItem("color"));
    console.log(sessionStorage.getItem("tamaño"));

    let miArray = new Array();
    miArray[0] = "nombre1";
    miArray[1] = "nombre2";
    miArray[2] = "nombre3";

    localStorage.setItem("nombres", JSON.stringify(miArray));
    let datosRecuperados = JSON.parse(localStorage.getItem("nombres"));
    console.log(datosRecuperados[0]);


}