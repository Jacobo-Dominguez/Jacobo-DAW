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


}