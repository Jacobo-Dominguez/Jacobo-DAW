"use strict"
{
    function cuentaAtras1(n) {
        //caso base
        if (n === 0) {
            console.log(n);
        } else {//caso recursivo
            console.log(n);
            cuentaAtras1(n - 1);
        }
    }
    cuentaAtras1(10);

    let cuentaAtras2 = function (n) {
        if (n === 0) {
            console.log(n);
        } else {
            console.log(n);
            cuentaAtras1(n - 1);
        }
    }
    cuentaAtras2(10);

    let cuentaAtras3 = (n) => {
        if (n === 0) {
            console.log(n);
        } else {
            console.log(n);
            cuentaAtras3(n - 1);
        }
    }
    cuentaAtras3(10);


    let sumaAtras = (n) =>  {
        if(n===0){
            return 0;
        }else{
            return n + sumaAtras(n-1);
        }
    }

    let s  = sumaAtras(4);
    console.log(`La suma atras es ${s}`);
}