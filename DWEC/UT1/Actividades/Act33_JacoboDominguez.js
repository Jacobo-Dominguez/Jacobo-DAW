"use strcit"
{
    /*
    33. Programa una función que valide que un texto sea un nombre válido, p.e. miFuncion (“Javier 
    Ferrer”) devolverá verdadero. NOTA: No puede haber números ni caracteres especiales como 
    ¡ o ¿  
    */

    console.log("Actividad 33. Programa una función que valide que un texto sea un nombre válido");

    function validarNombre(nombre) {
        const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/;
        return regex.test(nombre);
    }
    const nombre = "Javier Ferrer";
    console.log("Nombre original: " + nombre);
    console.log("Nombre válido: " + validarNombre(nombre));
    const nombre2 = "Javier 123";
    console.log("Nombre original: " + nombre2);
    console.log("Nombre válido: " + validarNombre(nombre2));
    const nombre3 = "Javier !@#";
    console.log("Nombre original: " + nombre3);
    console.log("Nombre válido: " + validarNombre(nombre3));
    console.log("========================================");
}