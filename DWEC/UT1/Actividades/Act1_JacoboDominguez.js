"use strict"
{

    // 1. Dados dos números indicar cuál es mayor, menor o si son iguales.
    let num1 = parseInt(prompt("Introduce el primer numero"));
    let num2 = parseInt(prompt("Introduce el segundo numero"));

    if (num1<num2){
        console.log("El primer numero (" + num1 + 
            ") es menor que el segundo numero (" + num2 + ")");
    }else if(num1>num2){
        console.log("El primer numero (" + num1 + 
            ") es mayor que el segundo numero (" + num2 + ")");
    }else{
        console.log("El primer numero (" + num1 + 
            ") es igual que el segundo numero (" + num2 + ")");
    }
}