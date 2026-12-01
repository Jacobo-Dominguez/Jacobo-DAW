"use strict"
{
    /*
    13. Realiza un formulario con dos elementos “select”. Al cambiar el primero, se actualizará
    el segundo. Al enviar el formulario, se comprobará que ambos han sido marcados.
    Cuando no tengan ninguna selección previa, los “select” mostrarán “Select no
    seleccionado”.
    Los valores del primer “select” serán “Alicante”, “Castellón”, “Valencia”.
    Por defecto no habrá ninguno seleccionado.
    Los valores del segundo “select” son:
        ● Para Alicante: “Alicante Capital”, “Elche”, “Orihuela”.
        ● Para Castellón: “Castellón Capital”, “Oropesa”, “Vinaroz”.
        ● Para Valencia: “Valencia Capital”, “Torrent”, “Mislata”. (Aquí saldrá por defecto
        seleccionado “Mislata”).
    */

    let formulario = document.getElementById("formulario");
    let selectProvincia = document.getElementById("provincia");
    let selectCiudad = document.getElementById("ciudad");

    const ciudadPorProvincias = {
        "Alicante": ["Alicante Capital", "Elche", "Orihuela"],
        "Castellón": ["Castellón Capital", "Oropesa del Mar", "Vinaroz"],
        "Valencia": ["Valencia Capital", "Torrent", "Mislata"]
    };

    selectProvincia.addEventListener('change', function (e) {
        let provinciaSeleccionada = selectProvincia.value;
        selectCiudad.innerHTML = '<option value="Select no seleccionado">Select no seleccionado</option>'

        if (provinciaSeleccionada !== "") {
            let ciudades = ciudadPorProvincias[provinciaSeleccionada];
            ciudades.forEach(ciudad => {
                let option = document.createElement('option');
                option.value = ciudad;
                option.textContent = ciudad;

                if (provinciaSeleccionada === "Valencia" && ciudad === "Mislata") {
                    option.selected = true;
                }
                selectCiudad.appendChild(option);
            });
        }
    });

    formulario.addEventListener("submit", function (e) {
        if (selectProvincia.value === "" || selectCiudad.value === "") {
            alert("Debes seleccionar una opción en ambos desplegables.");
            e.preventDefault();
        } else {
            alert("Formulario enviado correctamente: " + selectProvincia.value + " - " + selectCiudad.value);
        }
    });

}