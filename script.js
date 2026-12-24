// Function for Addition
function addition(a, b) {
    return a + b;
}

// Function for Subtraction
function subtraction(a, b) {
    return a - b;
}

// Function for Multiplication
function multiplication(a, b) {
    return a * b;
}

// Function for Division
function division(a, b) {

    if (b === 0) {
        return "Cannot divide by zero!";
    }

    return a / b;
}

// Get input values
function getNumbers() {

    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    if (num1.trim() === "" || num2.trim() === "") {
        document.getElementById("result").innerText =
            "Please enter both numbers!";
        return null;
    }

    return [Number(num1), Number(num2)];
}

// Display Result
function displayResult(value) {

    document.getElementById("result").innerText =
        "Result: " + value;
}

// Addition Button
document.getElementById("add").addEventListener("click", function () {

    let numbers = getNumbers();

    if (numbers === null) return;

    let result = addition(numbers[0], numbers[1]);

    displayResult(result);
});

// Subtraction Button
document.getElementById("subtract").addEventListener("click", function () {

    let numbers = getNumbers();

    if (numbers === null) return;

    let result = subtraction(numbers[0], numbers[1]);

    displayResult(result);
});

// Multiplication Button
document.getElementById("multiply").addEventListener("click", function () {

    let numbers = getNumbers();

    if (numbers === null) return;

    let result = multiplication(numbers[0], numbers[1]);

    displayResult(result);
});

// Division Button
document.getElementById("divide").addEventListener("click", function () {

    let numbers = getNumbers();

    if (numbers === null) return;

    let result = division(numbers[0], numbers[1]);

    displayResult(result);
});