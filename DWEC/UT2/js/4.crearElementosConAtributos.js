"use strict"
{
    /*
     * =========================================================================
     * TEMA 4: ATRIBUTOS, ATRIBUTOS `data-*`, ESTILOS CSS Y `classList`
     * -------------------------------------------------------------------------
     * Resumen para estudiar:
     * 1. Atributos por propiedad directa (`elem.id`, `elem.className`) vs métodos
     *    (`setAttribute`, `getAttribute`, `hasAttribute`, `removeAttribute`, etc.).
     * 2. Atributos personalizados `data-*` y acceso mediante `elem.dataset`.
     * 3. Estilos en línea mediante `elem.style` (propiedad camelCase o `setProperty`).
     * 4. Clases CSS mediante `elem.classList` (`add`, `remove`, `toggle`, `contains`, `replace`).
     * =========================================================================
     */

    /*
     * BLOQUE 1: Crear un elemento y asignar atributos estándar como propiedades JS
     * Se crea un `<div>` y se asignan `id`, `className` (no `class`, porque `class`
     * es palabra reservada en JS), `style` y se añade otra clase con `classList.add()`.
     */
    let nuevoDiv = document.createElement("div");
    nuevoDiv.id = "id1";
    nuevoDiv.className = "cDiv1";
    nuevoDiv.style = "color : red";
    //nuevoDiv.className += " cDiv2";
    nuevoDiv.classList.add("cDiv2");
    console.log(nuevoDiv);


    /*
     * BLOQUE 2: Gestión de atributos con métodos DOM (`setAttribute`, `hasAttribute`, `getAttributeNames`)
     * - `setAttribute("nombre", "valor")`: crea o modifica cualquier atributo HTML.
     * - `hasAttribute("nombre")`: devuelve `true`/`false` si existe ese atributo.
     * - `hasAttributes()`: devuelve `true` si el elemento tiene al menos un atributo.
     * - `getAttributeNames()`: devuelve un array con los nombres de todos sus atributos.
     */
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

    /*
     * BLOQUE 3: Obtener el valor de un atributo vs obtener el nodo Attr
     * - `getAttribute("id")`: devuelve el string con el valor (`"idP"`).
     * - `getAttributeNode("id")`: devuelve el objeto nodo `Attr` completo (`id="idP"`).
     */
    let attrId = nuevoParrafo.getAttribute("id");
    console.log(attrId);

    let attrNodeId = nuevoParrafo.getAttributeNode("id");
    console.log(attrNodeId);

    /*
     * BLOQUE 4: Insertar texto al `<p>`, meterlo en el `<div>` y añadir el `<div>` al `<body>`
     * - `appendChild(nuevoParrafo)` inserta `nuevoParrafo` dentro de `nuevoDiv` Y devuelve
     *   el propio nodo insertado (por eso `np` permite seguir modificando `id` a `"idP2"`).
     * - `document.body.append(nuevoDiv)` lo añade finalmente al DOM visible.
     */
    let nodotextoDelParrafo = document.createTextNode("texto del parrafo");
    nuevoParrafo.append(nodotextoDelParrafo);
    let np = nuevoDiv.appendChild(nuevoParrafo);
    np.setAttribute("id", "idP2");


    console.log(nuevoDiv);

    document.body.append(nuevoDiv);

    /*
     * BLOQUE 5: Eliminar atributos (`removeAttribute` vs `removeAttributeNode`)
     * - Se crean dos atributos inventados (`saludar` e `insultar`).
     * - `removeAttribute("saludar")`: elimina el atributo por su nombre (no devuelve nada).
     * - `removeAttributeNode(nodoAttr)`: elimina el objeto `Attr` y devuelve el nodo eliminado.
     */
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

    /*
     * BLOQUE 6: Comparativa de las 3 formas de leer el atributo `id`
     * - `getAttributeNode("id")` -> objeto Attr (`id="idP2"`)
     * - `getAttribute("id")`     -> string (`"idP2"`)
     * - `nuevoParrafo.id`        -> string (`"idP2"`) mediante propiedad directa
     */
    let attr1 = nuevoParrafo.getAttributeNode("id");
    let attr2 = nuevoParrafo.getAttribute("id");
    let attr3 = nuevoParrafo.id;

    console.log(attr1);
    console.log(attr2);
    console.log(attr3);

    /*
     * BLOQUE 7: Atributos personalizados `data-*` y objeto `dataset`
     * En `index.html`, `<a class="enlace" data-id="1" data-description="...">`.
     * - `enlace.dataset` devuelve un `DOMStringMap` con todos los atributos `data-*`
     *   quitando el prefijo `data-` (ej. `data-fono` -> `dataset.fono`).
     * - Se pueden leer/escribir con `setAttribute`/`getAttribute` o directamente vía `dataset`.
     */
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

    /*
     * BLOQUE 8: Modificar estilos CSS en línea (`element.style`)
     * Hay dos formas equivalentes de aplicar CSS en línea:
     * 1) `style.setProperty("propiedad-css", "valor")` -> usa el nombre CSS con guiones.
     * 2) `style.propiedadCss = "valor"`                -> usa camelCase (ej. `backgroundColor`).
     * Nota de estudio: `"%50"` y `"rigth"` son erratas en los apuntes (`"50%"` y `"right"`),
     * por lo que el navegador ignora esas dos propiedades concretas.
     */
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

    // Cambia el color de fondo de toda la etiqueta raíz `<html>`
    let html = document.documentElement;
    html.style.backgroundColor = "#adea90";
    
    /*
     * BLOQUE 9: Manipular clases CSS con `classList`
     * Sobre `<h3 id="idH3" class="cHache3 cImportante cContenido">`:
     * - `.add("c1")`         -> añade una clase.
     * - `.remove("c2")`      -> quita una clase.
     * - `.toggle("c1")`      -> si la tiene la quita; si no la tiene la añade.
     * - `[i]` / `.item(i)`   -> devuelve el nombre de la clase en esa posición (o `null`/`undefined`).
     * - `.contains("c1")`    -> devuelve `true`/`false` si tiene esa clase.
     * - `.replace("a", "b")` -> sustituye la clase `"a"` por `"b"`.
     */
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