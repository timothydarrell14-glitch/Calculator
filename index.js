let history = []

function add(a, b){
    let result = a + b
    history.push({
        calculation: `${a} + ${b}`,
        result: `${result}`
    })
    return result
}

function multiply(a, b){
    let result = a * b
    history.push({
        calculation: `${a} x ${b}`,
        result: `${result}`
    })
    return result
}

function divide(a, b){
    let result = a / b
    history.push({
        calculation: `${a} / ${b}`,
        result: `${result}`
    })
    return result
}

function subtract(a, b){
    let result = a - b
    history.push({
        calculation: `${a} - ${b}`,
        result: `${result}`
    })
    return result
}

console.log(add(4, 2))
console.log(multiply(4, 2))
console.log(divide(4, 2))
console.log(subtract(4, 2))
console.log(history)