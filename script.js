function sum(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}

function modulus(a, b) {
    return a % b;
}

function calculate(operator, a, b) {
    switch (operator) {
        case '+':
            return sum(a, b);
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
        case '%':
            return modulus(a, b);
        default:
            throw new Error("Invalid operator");
    }
}
function evaluateEquation(equation) {
    const equationArray = equation.split(/([+\-*/%])/);
    if (equationArray.length === 2) {
        throw new Error("Incomplete equation");
    }
    if (equationArray.length === 1 && !isNaN(parseFloat(equationArray[0]))) {
        return parseFloat(equationArray[0]);
    }

    return result = calculate(equationArray[1], parseFloat(equationArray[0]), parseFloat(equationArray[2]));
}

const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.buttons button');

let number = '';
let equation = '';
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const buttonText = button.textContent;
        if (!isNaN(buttonText) && !isNaN(parseFloat(buttonText))) {
            display.textContent += buttonText;
            let number = display.textContent;
            equation += buttonText;
        }
        if (buttonText === 'DEL') {
            display.textContent = display.textContent.slice(0, -1);
            equation = equation.slice(0, -1);
        }
        if (buttonText === 'AC') {
            display.textContent = '';
            equation = '';
        }
        if (['+', '-', '*', '/', '%'].includes(buttonText)) {

            display.textContent += `${buttonText}`;
            equation += `${buttonText}`;
        }
        if (buttonText === '.') {
            if (!number.includes('.')) {
                display.textContent += '.';
                equation += '.';
            }
        }
        if (buttonText === '=') {
            try {
                const result = evaluateEquation(equation);
                display.textContent = result;
                equation = result.toString();
            } catch (error) {
                display.textContent = 'Error';
                equation = '';
            }
        }
    });
});

