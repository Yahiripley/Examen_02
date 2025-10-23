//Evento que se dispara cuando se termina de cargar el DOM
//DOM: Document Object Model

document.addEventListener("DOMContentLoaded", function(){

    //Declaramos una variable en JavaScript que representa el
    var btnOK = document.getElementById("btn-ok")

    //Declaramos un evento click a ese boton
    btnOK.addEventListener("click", function(){

        //Aqui agarramos el valor (o contenido) de la caja de texto input
        //el cual retorna un tipo string
        var value1 = document.getElementById("input-value1").value;

        //Transforma el valor de la caja de texto a tipo float
        var value1Number = parseFloat(value1)

        //En una sola linea obtiene el valor del texto del input y lo transforma a float
        var value2Number = parseFloat(document.getElementById("input-value2").value);

        //isNaN = is not a number / No es un Número
        if(isNaN(value1Number)|| isNaN(value2Number)){
            //alert es un mensaje para el usuario
            alert("Introduce solamente valores númericos");
            //console son mensajes para el desarrollador
            console.error("El usuario ingresó un valor inválido");
            return;

        }

        //Mostramos una alerta del navegador con el contenido del input
        var result = value1Number + value2Number;
        alert ("La suma de los valores es " + result);
    })

})

document.addEventListener("DOMContentLoaded", function(){

   
    var btnOK2 = document.getElementById("btn-ok2")

    btnOK2.addEventListener("click", function(){

       
        var value1 = document.getElementById("input-value1").value;

       
        var value1Number = parseFloat(value1)

       
        var value2Number = parseFloat(document.getElementById("input-value2").value);

        if(isNaN(value1Number)|| isNaN(value2Number)){
           
            alert("Introduce solamente valores númericos");
           
            console.error("El usuario ingresó un valor inválido");
            return;

        }

       
        var result = value1Number - value2Number;
        alert ("La resta de los valores es " + result);
    })

})

document.addEventListener("DOMContentLoaded", function(){


    var btnOK3 = document.getElementById("btn-ok3")

    btnOK3.addEventListener("click", function(){

     
        var value1 = document.getElementById("input-value1").value;

    
        var value1Number = parseFloat(value1)

       
        var value2Number = parseFloat(document.getElementById("input-value2").value);

        if(isNaN(value1Number)|| isNaN(value2Number)){
  
            alert("Introduce solamente valores númericos");
    
            console.error("El usuario ingresó un valor inválido");
            return;

        }

        var result = value1Number * value2Number;
        alert ("La multiplicación de los valores es " + result);
    })

})

document.addEventListener("DOMContentLoaded", function(){

    var btnOK4 = document.getElementById("btn-ok4")

    btnOK4.addEventListener("click", function(){

      
        var value1 = document.getElementById("input-value1").value;

        var value1Number = parseFloat(value1)

      
        var value2Number = parseFloat(document.getElementById("input-value2").value);

        if(isNaN(value1Number)|| isNaN(value2Number)){
            
            alert("Introduce solamente valores númericos");
           
            console.error("El usuario ingresó un valor inválido");
            return;

        }

        var result = value1Number / value2Number;
        alert ("La división de los valores es " + result);
    })

})