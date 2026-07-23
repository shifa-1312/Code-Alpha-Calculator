

const display = document.getElementById("display");

function append(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;

        expression = expression.replace(/π/g, Math.PI);

        display.value = eval(expression);
    } catch (error) {
        display.value = "Error";
    }
}

function squareRoot() {
    display.value = Math.sqrt(parseFloat(display.value));
}

function square() {
    display.value = Math.pow(parseFloat(display.value), 2);
}

function power() {
    let num = parseFloat(display.value);
    let exp = prompt("Enter Power:");
    if (exp !== null) {
        display.value = Math.pow(num, exp);
    }
}

function sin() {
    display.value = Math.sin(parseFloat(display.value) * Math.PI / 180);
}

function cos() {
    display.value = Math.cos(parseFloat(display.value) * Math.PI / 180);
}

function tan() {
    display.value = Math.tan(parseFloat(display.value) * Math.PI / 180);
}

function logValue() {
    display.value = Math.log10(parseFloat(display.value));
}

function insertPi() {
    display.value += Math.PI.toFixed(5);
}