// Elementos del DOM
const display = document.getElementById('display');
let currentInput = '0';
let previousInput = '';
let operator = null;
let waitingForOperand = false;

// Función para actualizar la pantalla
function updateDisplay() {
    display.textContent = currentInput;
}

// Función para manejar números y punto decimal
function inputDigit(digit) {
    if (waitingForOperand) {
        currentInput = digit;
        waitingForOperand = false;
    } else {
        // Evitar múltiples ceros a la izquierda
        if (currentInput === '0' && digit !== '.') {
            currentInput = digit;
        } else {
            currentInput += digit;
        }
    }
    updateDisplay();
}

// Manejar punto decimal
function inputDecimal() {
    if (waitingForOperand) {
        currentInput = '0.';
        waitingForOperand = false;
    } else if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    updateDisplay();
}

// Manejar operadores
function handleOperator(nextOperator) {
    const inputValue = parseFloat(currentInput);
    if (previousInput !== '' && operator !== null && !waitingForOperand) {
        // Realizar cálculo pendiente
        const result = calculate(parseFloat(previousInput), inputValue, operator);
        currentInput = String(result);
        previousInput = currentInput;
        updateDisplay();
    } else {
        previousInput = currentInput;
    }
    operator = nextOperator;
    waitingForOperand = true;
}

// Realizar cálculo
function calculate(a, b, op) {
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b !== 0 ? a / b : 'Error';
        default: return b;
    }
}

// Ejecutar igual
function evaluate() {
    if (operator === null || waitingForOperand) return;
    const inputValue = parseFloat(currentInput);
    const result = calculate(parseFloat(previousInput), inputValue, operator);
    currentInput = String(result);
    updateDisplay();
    previousInput = '';
    operator = null;
    waitingForOperand = false;
}

// Limpiar todo
function clearAll() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    waitingForOperand = false;
    updateDisplay();
}

// Borrar último carácter
function deleteLast() {
    if (waitingForOperand) return;
    if (currentInput.length === 1) {
        currentInput = '0';
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
}

// Event listeners para los botones
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
        // Números
        if (button.hasAttribute('data-num')) {
            const num = button.getAttribute('data-num');
            if (num === '.') {
                inputDecimal();
            } else {
                inputDigit(num);
            }
        }
        // Operadores
        else if (button.hasAttribute('data-op')) {
            const op = button.getAttribute('data-op');
            // Convertir símbolos visuales a operadores reales
            let realOp = op;
            if (op === '÷') realOp = '/';
            if (op === '×') realOp = '*';
            handleOperator(realOp);
        }
        // Igual, clear y delete
        else if (button.hasAttribute('data-action')) {
            const action = button.getAttribute('data-action');
            if (action === 'equals') evaluate();
            else if (action === 'clear') clearAll();
            else if (action === 'delete') deleteLast();
        }
    });
});