"use strict"
{
    let formularioCompleto = document.querySelector("#idForm1");
    formularioCompleto.nTexto.value = "otro texto";
    formularioCompleto.nUrl.value = "otro url";

    let inputText1 = document.querySelector("#idTexto1");
    console.log(inputText1);
    console.log(inputText1.value);

    inputText1.value = "otro valor para texto 1";
    console.log(inputText1.getAttribute("name"));

    inputText1.addEventListener("input", function (e) {
        //console.log(e);
        console.log(e.data); //* El dato que acaba de entrar
        //console.log(e.target);
        console.log(e.target.value); //* Valor total del input
    });

    inputText1.addEventListener("change", function (e) {
        //console.log(e.data);
        console.log(e.target.value);
        //console.log(inputText1.value);
    });

    let textArea1 = document.querySelector("#idTextArea1");
    console.log(textArea1.value);
    textArea1.oninput = function (e) {
        console.log(e.data);
        console.log(e.target.value);
        // console.log(textArea1.value);
    }

    textArea1.onchange = function (e) {
        console.log(e.target.value);
    }

    let radioButtons = document.getElementsByName("nrbtn1");
    console.log(`Hay ${radioButtons.length} opciones`);

    radioButtons.forEach(elemento => {
        // console.log(elemento);
        console.log(elemento.value);
        console.log(elemento.previousElementSibling.textContent);
    });

    for (let elemento of radioButtons) {
        if (elemento.checked) {
            console.log(`El elemento elegido es ${elemento.value}`)
        }
    }

    for (let elemento of radioButtons) {
        elemento.addEventListener("change", function (e) {
            console.log(elemento.value);
            console.log(this.value);
            console.log(e.target.value);
        })
    }

    //let checkboxes = document.querySelectorAll('input[name="comidas"]');
    let checkboxes = document.getElementsByName("comidas");
    console.log("Hay " + checkboxes.length);

    checkboxes.forEach(elemento => {
        //console.log(elemento);
        console.log(elemento.value);
        console.log(elemento.previousElementSibling.textContent);
        if (elemento.checked) {
            console.log(`La opcion marcada es ${elemento.value}`)
        }
        elemento.addEventListener("change", function (e) {
            if (elemento.checked) {
                console.log(`Voy a comer un ${elemento.previousElementSibling.textContent}`)
            } else {
                console.log(`Pos ya no voy a comer un ${elemento.previousElementSibling.textContent}`)
            }
        })
    });

    let seleccion = document.querySelector("#idLenguajes");
    console.log(seleccion);
    for (let elemento of seleccion) {
        console.log(elemento);
        console.log(elemento.value);
        console.log(elemento.textContent);
        if (elemento.selected) {
            console.log(`La opcion seleccionada es ${elemento.value} y esta en la posicion ${seleccion.selectedIndex}`)
        }
    }

    Array.from(seleccion.options).forEach(elemento => {
        console.log(`El lenguaje elegido es ${elemento.value} y tiene el valor ${elemento.textContent}`)
    });
    console.log(seleccion.options[seleccion.selectedIndex].value)

    seleccion.addEventListener("change", function (e) {
        console.log(`El indice seleccionado es ${seleccion.selectedIndex}`);
        console.log("El valor del elemento seleccionado es " + seleccion.options[seleccion.selectedIndex].value);
        console.log("El texto del elemento seleccionado es " + seleccion.options[seleccion.selectedIndex].textContent)
    });

    //Datalist

    let listaDatos = document.querySelector("#idFrutas");
    Array.from(listaDatos.options).forEach(elemento => {
        console.log(elemento.value);
        console.log(elemento.textContent);
    });


    let cajaEntrada = document.querySelector("#idFrutas1");

    cajaEntrada.addEventListener("change", function (e) {
        console.log(cajaEntrada.value);
        console.log(e.target.va)
        //console.log(cajaEntrada.textContent);

        let opcionSeleccionada = Array.from(listaDatos.options).find((e) => e.value === cajaEntrada.value);
        if (opcionSeleccionada !== undefined) {
            console.log(`${opcionSeleccionada.textContent}`)
        }
    });




}