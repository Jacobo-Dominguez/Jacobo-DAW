"use strict"
{
    let miCallBack = () => alert("Hola mundo con retraso");

    setTimeout(miCallBack, 1000);

    let miArray = ["Perro", "Gato", "Elefante"];

    let f = function () {
        for (let animal of miArray) {
            console.log(animal);
        }
        for (let i = 0; i < 5000; i++) {
            console.log("-");
        }
    }

    function modificarArray(array, callback) {
        array.push("Jirafa");
        callback();
        array.push("Rinoceronte");
    }
    modificarArray(miArray, f);

    function saludar(nombre, callback) {
        console.log(`Hola, ${nombre}`);
        callback("Pepe");
    }

    function despedirse(n) {
        console.log(`Adios, ${n}`);
    }
    saludar("Carlos", despedirse);
}