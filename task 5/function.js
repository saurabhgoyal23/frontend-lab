let age = prompt("Enter your age:");

age = Number(age);


if (age >= 18) {
    alert("You are eligible to vote.");
    document.write("You are eligible to vote.");
}
else {
    alert("You are not eligible to vote.");
    document.write("You are not eligible to vote.");
}

let result = age >= 18 ? "Eligible" : "Not Eligible";

document.write("<br><br>Result: " + result);