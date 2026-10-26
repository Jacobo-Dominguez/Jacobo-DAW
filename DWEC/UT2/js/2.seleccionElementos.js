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

    let elementoCicloMotor = document.getElementById("idCiclomotor");
}