"use strict"
{
    /* EXERCISE 1: Using prompt, ask a number N 
    to an user and create in DOM N paragraphs with 
    a random number between 0 and 10 each one 
    (both included).
    */

    let n = prompt("Introduce un numero: ", 10);
    for (let i = 0; i < n; i++) {
        let p = document.createElement("p");
        let random = Math.floor(Math.random() * 11);
        p.classList.add("cEj1"); // Para el ejercico 4
        p.innerHTML = `${random}`;
        document.body.append(p);
    }

    /*
    EXERCISE 2: Using prompt, ask a number N to an user 
    and create in DOM N H2 elements writing your name 
    in bold and italic + a random number 
    between 0 and 10 in each H2.
    */

    let n2 = prompt("Introduce un numero: ", 10);
    if (!isNaN(n2)) {
        for (let i = 0; i < n2; i++) {
            let h2 = document.createElement("h2");
            let random = Math.floor(Math.random() * 11);
            h2.innerHTML = `<strong><i> Jacobo +  ${random} <i></strong>`;
            document.body.append(h2);
        }
    } else {
        alert("no es un numero")
    }

    /*
    EXERCISE 3: Using prompt, ask a number N to an 
    user and create in DOM an unordered list with 
    N random numbers between 1 and 15 for each 
    element in bold.
    */

    let n3 = prompt("Introduce un numero: ", 10);
    if (!isNaN(n3)) {
        let ul = document.createElement("ul");
        for (let i = 0; i < n3; i++) {
            let li = document.createElement("li");
            let random = Math.floor(Math.random() * 15 + 1);
            ul.appendChild(li);
            li.outerHTML = `<li><strong>${random} </strong></li>`;
        }
        document.body.append(ul)
    } else {
        alert("no es un numero")
    }

    /*
    EXERCISE 4: Create an image and put it after the last
    random number in exercise one
    */
    let img = document.createElement("img");
    img.setAttribute("src",
        "https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg");
    img.style.setProperty("width", "50px");

    let listaPEj1 = document.body.querySelectorAll(".cEj1");
    console.log(listaPEj1);
    let ultimoPEj1 = listaPEj1[listaPEj1.length - 1];
    ultimoPEj1.insertAdjacentElement("afterend", img);
    let saltoLinea = document.createElement("br")
    img.insertAdjacentElement("afterend", saltoLinea);


    /*
    EXERCISE 5: Create a link to www.google.es before 
    the first child of the H2 in exercise number two   
    */

    let enlace = document.createElement("a");
    enlace.setAttribute("href", "https://www.google.es");
    enlace.innerHTML = "Google";
    let listaH2 = document.body.querySelectorAll("h2");
    let primerH2 = listaH2[0];
    primerH2.insertAdjacentElement("beforebegin", enlace);

    // let elPrimerH2DelEj2 = document.body.querySelector("#idEj2_1");
    // console.log(elPrimerH2DelEj2);
    // let enlace2 = document.createElement("a");
    // enlace2.href = "https://www.google.es";
    // enlace2.textContent = "Google";
    // elPrimerH2DelEj2.insertAdjacentElement("beforebegin", enlace2);

    /*
    EXERCISE 6: Create a paragraph with your name 
    and put it after the end of unorderer list in 
    exercise three
    */
    let pNombre = document.createElement("p");
    pNombre.innerHTML = "Jacobo";
    let listaUl = document.body.querySelector("ul")
    listaUl.insertAdjacentElement("afterend", pNombre)
}