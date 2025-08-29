var contador = document.getElementById("count");
var decrementar = document.getElementById("decrement");
var resetar = document.getElementById("reset");
var incrementar = document.getElementById("increment");

var number = 0;

contador.innerText = number;

decrementar.addEventListener("click", function(){
    number--;
   contador.innerText = number; 
 
})

resetar.addEventListener("click", function(){
    number = 0;
   contador.innerText = number; 
})

incrementar.addEventListener("click", function(){
    number++;
   contador.innerText = number; 
})

if (number < 0) {
    d
}