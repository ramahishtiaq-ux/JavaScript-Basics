
// Introduction
function changeText() {
    document.getElementById("demo").innerHTML = "JavaScript Working!";
}

// Where To
function show() {
    alert("JavaScript Function Working!");
}

// Output
function output() {
    console.log("Hello World");
    alert("Welcome");
}

// Syntax
function syntax() {
    let name = "Ramah";
    let age = 22;

    document.getElementById("result").innerHTML =
    name + " " + age;
}

// Operators
function calculate() {
    let a = Number(document.getElementById("a").value);
    let b = Number(document.getElementById("b").value);

    document.getElementById("result").innerHTML =
    "Addition: " + (a + b) +
    "<br>Subtraction: " + (a - b) +
    "<br>Multiplication: " + (a * b) +
    "<br>Division: " + (a / b) +
    "<br>Modulus: " + (a % b);
}
