"use strict"
{
    let str = "HOLA MUNDO";
    let strJson = JSON.stringify(str);
    console.log(str);
    console.log(strJson);

    let informacionOriginal = JSON.parse(strJson);
    console.log(informacionOriginal);

    let miArray = new Array();
    miArray[0] = "hola mundo";
    miArray[1] = "hola galaxia";

    let miArrayJson = JSON.stringify(miArray);
    console.log(miArray);
    console.log(miArrayJson);
    informacionOriginal = JSON.parse(miArrayJson);
    console.log(informacionOriginal);

    let miOL = {
        nombre: "Juan",
        edad: 20,
        dni: "29123456J",
    }
    let miOLJson = JSON.stringify(miOL);
    console.log(miOL);
    console.log(miOLJson);

    informacionOriginal = JSON.parse(miOLJson);
    console.log(informacionOriginal);

    let miArrayOL = new Array();
    miArrayOL.push(miOL);
    let miOL2 = {
        nombre: "Jacobo",
        edad: 28,
        dni: "92345678K",
    }

    miArrayOL.push(miOL2);

    let miArrayOLJson = JSON.stringify(miArrayOL);
    console.log(miArrayOL);
    console.log(miArrayOLJson);
    informacionOriginal = JSON.parse(miArrayOLJson);
    console.log(informacionOriginal);
}