/*-------------------------------- Constants --------------------------------*/

const numberElements = document.querySelectorAll('.number')

const operatorElements = document.querySelectorAll('.operator')

const equalsElement = document.querySelector('.equals')

const clearElement = document.querySelector('#clear')

const displayElement = document.querySelector('.display')

/*------------------------ Cached Element References ------------------------*/

console.log(numberElements)
console.log(operatorElements)
console.log(equalsElement)
console.log(clearElement)
console.log(displayElement)

/*-------------------------------- Variables --------------------------------*/

let number1 = null
let number2 = null
let operator = null
let equals = null

/*-------------------------------- Functions --------------------------------*/

function handleNumber(event) {
    console.log(`Clicked on ${event.target.textContent}`)

    if (!number1 && !number2 && !operator) {
        number1 = event.target.textContent
        displayElement.textContent = number1
    }
    else if (number1 && !number2 && !operator) {
        number1 = number1 + event.target.textContent
        displayElement.textContent = number1
    }

        if (number1 && operator && !number2) {
        number2 = event.target.textContent
        displayElement.textContent = number2
    }
    else if (number1 && operator && number2) {
        number2 = number2 + event.target.textContent
        displayElement.textContent = number2
    }


    console.log(`Number1: ${number1}`)
    console.log(`Number2: ${number2}`)
    console.log(`Operator: ${operator}`)

}


function handleOperator(event) {
    console.log(`Clicked on ${event.target.textContent}`)
    if (number1 && !operator && !number2) {
        operator = event.target.textContent
    }
    else if (number1 && operator && !number2) {
        operator = event.target.textContent
    }
    displayElement.textContent = operator


    console.log(`Number1: ${number1}`)
    console.log(`Number2: ${number2}`)
    console.log(`Operator: ${operator}`)

}


function handleEquals(event) {
    console.log(`Clicked on ${event.target.textContent}`)

    let num1 = Number(number1)
    let num2 = Number(number2)

        if (operator === "+") {
           equals = num1 + num2
        }
        else if (operator === "-") {
           equals = num1 - num2
        }
        else if (operator === "*") {
           equals = num1 * num2
        }
        else if (operator === "/") {
           equals = num1 / num2
        }

    displayElement.textContent = equals
    number1 = equals
    number2 = null
    operator = null

    console.log(`Number1: ${number1}`)
    console.log(`Number2: ${number2}`)
    console.log(`Operator: ${operator}`)
    console.log(`Operator: ${equals}`)

}

function clear(event){
    number1 = null
    number2 = null
    operator = null
    equals = null

displayElement.textContent = " "
}

/*----------------------------- Event Listeners -----------------------------*/

equalsElement.addEventListener('click', handleEquals)

clearElement.addEventListener('click', clear)

for (let oneNumberElement of numberElements) {
    oneNumberElement.addEventListener('click', handleNumber)
}

for (let oneOperatorElement of operatorElements) {
    oneOperatorElement.addEventListener('click', handleOperator)
}