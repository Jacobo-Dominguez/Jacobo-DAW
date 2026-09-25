"use strict"
{
    let num1 = 3;
    let num2 = 5;

    num2+=num1; // 5+3 = 8
    console.log(num2);

    num2-=num1; // 8-3 = 5
    console.log(num2);

    num2*=num1; // 5*3 = 15
    console.log(num2);

    num2/=num1; // 15/3= 5
    console.log(num2);

    num2%=num1; // 5%3 = 2
    console.log(num2);

    let a = 10;
    let b = 10;
    if(a==b){
        console.log("Son iguales");
    }else{
        console.log("No son iguales")
    }

    let c = 10;
    let d = "10";
    if(c==d){
        console.log("Son iguales");
    }else{
        console.log("No son iguales")
    }

    let e = 10;
    let f = "10";
    if(e===f){
        console.log("Son iguales");
    }else{
        console.log("No son iguales")
    }

    let g = 10;
    let h = 10;
    if(g!=h){
        console.log("Son distintos");
    }else{
        console.log("No son distintos")
    }

    let i = 10;
    let j = 10;
    if(i!==j){
        console.log("Son distintos");
    }else{
        console.log("No son distintos")
    }


    let edadAna, edadLuis;
    // Usamos parseInt para cambiar a entero
    edadAna = parseInt(prompt("Introduce la edad de Ana", ""));
    edadLuis = parseInt(prompt("Introduce la edad de Luis", ""));
    if(typeof edadAna==="number" && typeof edadLuis==="number"){
        if (edadAna > edadLuis){
        console.log("Ana es mayor que Luis");
        console.log(" Ana tiene " + edadAna + " años y Luis " + edadLuis);
        }else{
        console.log("Ana es menor que Luis");
        console.log(" Ana tiene " + edadAna + " años y Luis " + edadLuis);
        }
    }
    
}