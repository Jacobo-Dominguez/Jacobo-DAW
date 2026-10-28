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
}