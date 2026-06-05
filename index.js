const display = document.getElementById('display');

// Adds numbers or operators to the screen
function appendValue(val) {
    display.value += val;
}

// Clears the entire screen
function clearDisplay() {
    display.value = '';
}

// Removes the last character entered
function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;

        // Don't do anything if the display is empty
        if (expression.trim() === '') return;

        expression = expression.replace(/sin\(([^)]+)\)/g, 'Math.sin(($1) * Math.PI / 180)');
        expression = expression.replace(/cos\(([^)]+)\)/g, 'Math.cos(($1) * Math.PI / 180)');
        expression = expression.replace(/tan\(([^)]+)\)/g, 'Math.tan(($1) * Math.PI / 180)');

        // Solve the mathematical string
        let result = eval(expression);

        // Handle cases like 1/0 (Infinity)
        if (!isFinite(result)) {
            display.value = "Math Error";
        } else {
            
            display.value = parseFloat(result.toFixed(10));
        }
    } catch (error) {
        // This catches mismatched brackets or invalid operators
        display.value = "Syntax Error";
    }
}
