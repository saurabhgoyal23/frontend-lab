
function greet() {
    return "Hello, Welcome to JavaScript!";
}

function counter() {
    let count = 0;

    return function() {
        count++;
        return count;
    };
}

let result = counter();


(function() {
    document.getElementById("output").innerHTML +=
    "<h3>IIFE: This function runs automatically.</h3>";
})();


let numbers = [1, 2, 3, 4, 5];


let each = "";
numbers.forEach(function(num) {
    each += num + " ";
});


let squares = numbers.map(function(num) {
    return num * num;
});


let even = numbers.filter(function(num) {
    return num % 2 == 0;
});


let sum = numbers.reduce(function(total, num) {
    return total + num;
}, 0);


let output = document.getElementById("output");

output.innerHTML += "<p>" + greet() + "</p>";
output.innerHTML += "<p>Closure: " + result() + ", " + result() + "</p>";
output.innerHTML += "<p>forEach: " + each + "</p>";
output.innerHTML += "<p>map (Squares): " + squares + "</p>";
output.innerHTML += "<p>filter (Even): " + even + "</p>";
output.innerHTML += "<p>reduce (Sum): " + sum + "</p>";