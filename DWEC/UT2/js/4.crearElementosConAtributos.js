"use strict"
{
    let nuevoDiv = document.createElement("div");
    nuevoDiv.id = "id1";
    nuevoDiv.className = "cDiv1";
    nuevoDiv.style = "color : red";
    //nuevoDiv.className += " cDiv2";
    nuevoDiv.classList.add("cDiv2");
    console.log(nuevoDiv);


    let nuevoParrafo = document.createElement("p");
    nuevoParrafo.setAttribute("id", "idP"); // nuevoParrafo.id = "idP"
    nuevoParrafo.setAttribute("name", "nP"); // nuevoParrafo.name = "nP"
    nuevoParrafo.setAttribute("class", "cP");
    console.log(nuevoParrafo.hasAttribute("id"));
    console.log(nuevoParrafo.hasAttribute("style"));
    console.log(nuevoParrafo.hasAttributes());
    let nombreAtributos = nuevoParrafo.getAttributeNames();
    console.log(nombreAtributos);
    nuevoParrafo.setAttribute("style", "color: red");

    console.log(nuevoParrafo);

    let attrId = nuevoParrafo.getAttribute("id");
    console.log(attrId);

    let attrNodeId = nuevoParrafo.getAttributeNode("id");
    console.log(attrNodeId);

    let nodotextoDelParrafo = document.createTextNode("texto del parrafo");
    nuevoParrafo.append(nodotextoDelParrafo);
    let np = nuevoDiv.appendChild(nuevoParrafo);
    np.setAttribute("id", "idP2");


    console.log(nuevoDiv);

    document.body.append(nuevoDiv);

    // remove

    nuevoParrafo.setAttribute("saludar", "hola");
    nuevoParrafo.setAttribute("insultar", "feo");
    nombreAtributos = nuevoParrafo.getAttributeNames();
    console.log(nombreAtributos);
    nuevoParrafo.removeAttribute("saludar");
    nombreAtributos = nuevoParrafo.getAttributeNames();
    console.log(nombreAtributos);
    let atributoNodoEliminado = nuevoParrafo.removeAttributeNode(nuevoParrafo.getAttributeNode("insultar"));
    nombreAtributos = nuevoParrafo.getAttributeNames();
    console.log(nombreAtributos);

    let attr1 = nuevoParrafo.getAttributeNode("id");
    let attr2 = nuevoParrafo.getAttribute("id");
    let attr3 = nuevoParrafo.id;

    console.log(attr1);
    console.log(attr2);
    console.log(attr3);

    // Atributos data
    let enlace = document.querySelector(".enlace");
    console.log(enlace);
    console.log(enlace.dataset);

    // El data- solo indica que es tipo data, solo se imprime fono
    enlace.setAttribute("data-fono", "cobrar dinero");
    enlace.setAttribute("data-description", "otra cosa");
    console.log(enlace.dataset);
    enlace.dataset.description = "hoy es martes";
    console.log(enlace.dataset);
    console.log(enlace.getAttribute("data-id"));

    // Atributos CSS
    console.log(enlace.style);
    console.log(enlace.style.color);
    console.log(enlace.style.backgroundColor);

    enlace.style.setProperty("text-decoration", "none");
    enlace.style.textDecoration = "underline";
    enlace.style.setProperty("background-color", "yellow");
    enlace.style.display = "inline-block";
    enlace.style.width = "%50";
    enlace.style.textAlign = "rigth";

    let html = document.documentElement;
    html.style.backgroundColor = "#adea90";
    
    let miH3 = document.querySelector("#idH3");
    miH3.classList.add("cUno");
    miH3.classList.add("cDos");
    console.log(miH3.classList);
    miH3.classList.remove("cDos");
    console.log(miH3.classList);
    miH3.classList.toggle("cUno"); // si existe la quita, si no la añade
    miH3.classList.toggle("cUno");
    console.log(miH3.classList[0]);
    console.log(miH3.classList[4]);
    console.log(miH3.classList[1]);
    console.log(miH3.classList.item(1));
    console.log(miH3.classList.contains("cUno"));
    console.log(miH3.classList.contains("cDos"));
    miH3.classList.replace("cUno", "cDos");
    console.log(miH3.classList);


}