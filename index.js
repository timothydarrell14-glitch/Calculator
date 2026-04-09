let history = []

function add(a, b){                    // Created funciton for addition 
    let result = a + b                 // Calculation
    history.push({                     // Adds result to the history array 
        calculation: `${a} + ${b}`,
        result: `${result}`
    })
    return result                      // End of execution 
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