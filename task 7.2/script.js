 
let mainImage = document.getElementById("mainImage");


let buttons = document.querySelectorAll(".thumb");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

    
        let smallImage = button.querySelector("img");

        
        mainImage.src = smallImage.src;

    });

});