"use strict"
{
    let listas = document.getElementsByTagName("ul");
    for (let elem of listas){
        console.log(elem);
        console.log(elem.textContent);
        let myArray1 = elem.textContent.trim().split("\n");
        console.log(myArray1);
        
    }
    
    console.log("-----------------");

    listas = document.getElementsByClassName("cListaVehiculos");
        for (let elem of listas){
            console.log(elem);
            console.log(elem.textContent);
        }

    console.log("-----------------");

    listas = document.getElementsByName("nLista");
        for (let elem of listas){
            console.log(elem);
            console.log(elem.textContent);
        }

    console.log("-----------------");

    listas = document.getElementsByName("nLista");
    listas.forEach(elem => {
        console.log(elem);
        console.log(elem.textContent);
    });

    console.log("-----------------");

    let elementoCicloMotor = document.getElementById("idCiclomotores");
    console.log(elementoCicloMotor);
    console.log(elementoCicloMotor.textContent);

    console.log("-----------------");

    let elemento = document.querySelector("#idCoches");  // id (#) o class (.)
    console.log(elemento);

    console.log("-----------------");

    elemento = document.querySelector(".cListaVehiculos"); // id (#) o class (.)
    console.log(elemento);

    console.log("-----------------");

    elemento = document.querySelector("ul"); // id (#) o class (.)
    console.log(elemento);
    elemento = document.querySelector("p"); // id (#) o class (.)
    console.log(elemento);
    console.log(elemento.textContent);

    console.log("-----------------");

    elemento = document.querySelector('[name="nLista"]'); // id (#) o class (.)
    console.log(elemento);

    let elementos = document.querySelectorAll('[name="nLista"]');
    console.log(elementos);
    elementos.forEach(elemento => {
        console.log(elemento);
        console.log(elemento.textContent);
    });
}