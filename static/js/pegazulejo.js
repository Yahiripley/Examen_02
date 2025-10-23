ocument.addEventListener("DOMContentLoaded", function(){


    var btnOKR = document.getElementById("btn-okR")

    btnOKR.addEventListener("click", function(){

     
        var value1 = document.getElementById("input-value1").value;

    
        var value1Number = parseFloat(value1)

       
        var value2Number = parseFloat(document.getElementById("input-value2").value);

        if(isNaN(value1Number)|| isNaN(value2Number)){
  
            alert("Introduce solamente valores númericos");
    
            console.error("El usuario ingresó un valor inválido");
            return;

        }

        var ancho = (value1Number * 100);
        var largo = (value2Number * 100);
        

        
        alert ("El calculo de los valores es " + (ancho * largo)/10000 + "cm2" +  "El calculo de la cantidad de azulejos es:" + (ancho * largo)/(ancho * largo)/10000);
    })

})