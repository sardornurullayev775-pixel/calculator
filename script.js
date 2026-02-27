// DOM elementlari
const calculator = document.getElementById('calculator');
const calculationDisplay = document.getElementById('calculation');
const resultDisplay = document.getElementById('result');
const memoryIndicator = document.getElementById('memoryIndicator');
const themeToggle = document.getElementById('themeToggle');
const clearHistoryBtn = document.getElementById('clearHistory');
const historyList = document.getElementById('historyList');

// Kalkulator holati
let currentInput = '0';
let previousInput = '';
let operation = null;
let shouldResetScreen = false;
let memory = 0;

// Tema holati
let isDarkTheme = true;

// Hisoblar tarixi;
let calculationHistory = JSON.parse(localStorage.getItem('calcHistory')) || [];

// Dastur yuklanmoqda
document.addEventListener('DOMContentLoaded', ()=>{
    updateDisplay();
    renderHistory();

    // Tugmalarni qayta ishlash
    document.querySelectorAll('.btn').forEach(button =>{
        button.addEventListener('click', ()=>{
            const {number, operation, action} = button.dataset;

            if (number !== undefined){
                appendNumber(number);
            } else if (operation !== undefined){
                chooseOperation(operation);
            } else if (action !== undefined){
                executeAction(action);
            }
        });
    });

    // Klaviatura qo'llab-qo'llab quvvatlash
    document.addEventListener('keydown', handleKeybaordInput);

    // Tema almashtirish
    themeToggle.addEventListener('click', toggleTheme);

    // Tarixni tozalash
    clearHistoryBtn.addEventListener('click', clearHistory);

});

// Raqam qo'shish
function appendNumber(number){
    if(currentInput === '0' || shouldResetScreen){
        currentInput = number;
        shouldResetScreen = false;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

// Operatsiya tanlash
function chooseOperation(op){
    if(currentInput === '') return;
    if(previousInput !== '' && operation !== null){
        compute();
    }

    operation = op;
    previousInput = currentInput;
    shouldResetScreen = true;

    updateDisplay();
}

// Hisoblash
function compute(){
    let computation;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if(isNaN(prev) || isNaN(current)) return;

    switch (operation){
        case "+":
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '×':
            computation = prev * current;
            break;
        case '÷':
            if(current === 0){
                alert("Nolga bo'lish mumkin emas!");
                return
            }
            computation = prev / current;
            break;
        default:
            return;
        
    }

    addToHistory(`${previousInput} ${operation} ${currentInput} = ${computation}`);

    currentInput = computation.toString();
    operation = null;
    previousInput = '';
    shouldResetScreen = true;

    updateDisplay();
}

function executeAction(action){
    switch(action){
        case 'clear':
            clear();
            break;
        case ' delete':
            deleteLast();
            break;
        case 'equals':
            compute();
            break;
        case 'memory-add':
            memoryAdd();
            break;
        case 'memory-subtract':
            memorySubtract();
            break;
        case 'memory-recall':
            memoryRecall();
            break;
        case 'memory-clear':
            memoryClear();
            break;

    }
}


function clear(){
    currentInput = '0';
    previousInput = '';
    operation = null;
    updateDisplay()
}

function deleteLast(){
    if(currentInput.length === 1){
        currentInput ='0';
    } else{
        currentInput = currentInput.slice(0, -1)
    }
    updateDisplay();
}

function memoryAdd(){
    memory += parseFloat(currentInput) || 0;
    updateMemoryIndicator();
}


function memorySubtract(){
    memory -=parseFloat(currentInput) || 0;
    updateMemoryIndicator();
}

function memoryRecall(){
    currentInput = memory.toString();
    updateDisplay();
}

function memoryClear(){
    memory = 0;
    updateMemoryIndicator();
}

function updateMemoryIndicator(){
    if(memory !== 0){
        memoryIndicator.classList.add('active');
    } else {
        memoryIndicator.classList.remove('active');
    }
}

function updateDisplay(){
    resultDisplay.textContent = currentInput;

    if(currentInput !== null){
        calculationDisplay.textContent = `${previousInput} ${operation}`
    } else {
        calculationDisplay.textContent = previousInput;
    }
}

function addHistory(calculation){
    calculationHistory.unshift({
        id: Date.now(),
        calculation: calculation.split('=')[0],
        result: calculation.split('=')[1],
        timestamp: new Date().toLocaleString()
    });


    if(calculationHistory.length > 10){
        calculationHistory.pop();
    }
    localStorage.setItem('calcHistory', JSON.stringify(calculationHistory));
    renderHistory();
}


function renderHistory(){
    historyList.innerHTML = '';

    calculationHistory.forEach(item =>{
        const li = document.createElement('li');
        li.className = 'history-item';
        li.innerHTML= `
        <span class="history-calculation">${item.calculation}</span>
        <span class="history-result">${item.result}</span>
        `;
        historyList.appendChild(li);
    })
}

function clearHistory(){
    if(confirm("Barcha hisoblar tarixini o'chirishni xoxlaysizmi?")){
        calculationHistory = [];
        localStorage.setItem('calcHIstory', JSON.stringify
            (calculationHistory));
            renderHistory();
    }
}


function toggleTheme(){
    isDarkTheme = !isDarkTheme;

    if(isDarkTheme){
        calculator.classList.remove('light');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        calculator.classList.add('light');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

