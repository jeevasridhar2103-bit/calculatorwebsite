// State variables to manage inputs cleanly
let displayValue = '0';
let previousValue = '';
let currentOperator = null;
let expectationReset = false;

const currentValView = document.getElementById('current-val');
const expressionView = document.getElementById('expression');

// Format and output values dynamically to elements
function refreshDisplay() {
    currentValView.innerText = displayValue;
    if (currentOperator && previousValue !== '') {
        const readableOp = currentOperator === '*' ? '×' : currentOperator === '/' ? '÷' : currentOperator;
        expressionView.innerText = `${previousValue} ${readableOp}`;
    } else {
        expressionView.innerText = '';
    }
}

// Handler logic for number keys
function handleDigit(digit) {
    if (displayValue === '0' || expectationReset) {
        displayValue = digit;
        expectationReset = false;
    } else {
        if (displayValue.replace('-', '').length < 10) { // Limit number lengths safely
            displayValue += digit;
        }
    }
    refreshDisplay();
}

// Decimal entry verification checks
function handleDecimal(dot) {
    if (expectationReset) {
        displayValue = '0.';
        expectationReset = false;
        refreshDisplay();
        return;
    }
    if (!displayValue.includes(dot)) {
        displayValue += dot;
    }
    refreshDisplay();
}

// Sign toggle controller management (+/-)
function toggleSign() {
    if (displayValue === '0' || displayValue === 'Error') return;
    if (displayValue.startsWith('-')) {
        displayValue = displayValue.substring(1);
    } else {
        displayValue = '-' + displayValue;
    }
    refreshDisplay();
}

// Operations staging assignment logic configurations
function handleOperator(op) {
    if (currentOperator && !expectationReset) {
        evaluateExpression();
    }
    previousValue = displayValue;
    currentOperator = op;
    expectationReset = true;
    refreshDisplay();
}

// Percentage calculator conversion processing configuration
function handlePercentage() {
    let value = parseFloat(displayValue);
    if (isNaN(value) || displayValue === 'Error') return;
    
    // Divide active sequence value by 100 cleanly 
    displayValue = parseFloat((value / 100).toPrecision(12)).toString();
    refreshDisplay();
}

// Backspace structural processing control array setup
function handleBackspace() {
    if (expectationReset || displayValue === 'Error') {
        clearAll();
        return;
    }
    if (displayValue.length > 1) {
        displayValue = displayValue.slice(0, -1);
        if (displayValue === '-') displayValue = '0';
    } else {
        displayValue = '0';
    }
    refreshDisplay();
}

// System reset purge engine configurations
function clearAll() {
    displayValue = '0';
    previousValue = '';
    currentOperator = null;
    expectationReset = false;
    refreshDisplay();
}

// Math evaluation machine configuration execution blocks
function evaluateExpression() {
    if (!currentOperator || expectationReset) return;

    const leftOperand = parseFloat(previousValue);
    const rightOperand = parseFloat(displayValue);

    if (isNaN(leftOperand) || isNaN(rightOperand)) return;

    let computedOutput = 0;

    switch (currentOperator) {
        case '+': computedOutput = leftOperand + rightOperand; break;
        case '-': computedOutput = leftOperand - rightOperand; break;
        case '*': computedOutput = leftOperand * rightOperand; break;
        case '/':
            if (rightOperand === 0) {
                displayValue = 'Error';
                currentOperator = null;
                previousValue = '';
                expectationReset = true;
                refreshDisplay();
                return;
            }
            computedOutput = leftOperand / rightOperand;
            break;
        default: return;
    }

    // Clean Float precision tracking handling safely (removes trail errors like 0.1 + 0.2)
    displayValue = parseFloat(computedOutput.toPrecision(12)).toString();
    currentOperator = null;
    previousValue = '';
    expectationReset = true;
    refreshDisplay();
}

// Real-time physical keyboard listeners mappings
window.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') handleDigit(e.key);
    if (e.key === '.') handleDecimal('.');
    if (e.key === '+') handleOperator('+');
    if (e.key === '-') handleOperator('-');
    if (e.key === '*') handleOperator('*');
    if (e.key === '/') { e.preventDefault(); handleOperator('/'); }
    if (e.key === '%') handlePercentage();
    if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); evaluateExpression(); }
    if (e.key === 'Backspace') handleBackspace();
    if (e.key === 'Escape') clearAll();
});
