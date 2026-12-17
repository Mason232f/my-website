// This is a single line comment and is ignored by the browser

/*
This is a
multi-line
comment
*/

// script.js
// Welcome to JavaScript!
// console.log("JavaScript file loaded successfully!");


// console.log('Hello World')       // Same as print() in python
// console.warn("Be Careful")
// console.error('This is an error message')

// Write a script that logs your name, age,
// and customized warning and error messages.

// arithmetic Operators
// Basic Operators: +, -, *, (Multiplication), / (division)
// Modulus Operator: a%b -> remainder after
// Exponents: a ** b -> a raised to the b power
// Increment (++) & Decrement (--): Quick +1 or -1 operations

// let lives = 3
// lives--
// console.log(lives)

// Concatenation and Template Literals
// Concatenation: method for combining strings by adding them

// const userName = 'Sam'
// const userAge = '17'
// const favoriteSubject = 'Math'

// console.log(Number(userAge) * .12)

// Method 1: Concatenation
// const message = 'Hello, my name is ' + userName + ' and I am ' + userAge + ' old.'
// console.log(message)

// Method 2: Template Literals
// const messageTwo = 'Hello, my name is ${userName} and I am ${userage} years old';
// console.log(messageTwo)

// Challenge day 2
// const amount = prompt("Total Cost? ")
// const tip = prompt("Tip Percentage? ")
// const tipcalc = tip/100
// const calculated = Number(amount)*(Number(tip)/100)
// const finalamount = amount+calculated
// console.log(Number(calculated)+ " tip +  " + amount + " = " + finalamount + " is your total cost")


// Javascript Functions
// function function_name(params) {
// body of function
//}
function slope(x1, y1, x2, y2) {
    const numerator = y2 - y1;
    const denominator = x2 - x1
    
    if (denominator === 0) {
        return NaN
    }

    const slope = numerator/denominator
    return slope
}


// Arrow Functions
// const function_name = (params) => {
//     body of function
//}
const slope2 = (x1, y1, x2, y2) => {
    const numerator = y2 - y1;
    const denominator = x2 - x1
    
    if (denominator === 0) {
        return NaN
    }

    const slope = numerator/denominator
    return slope
}




// user_slope = slope2(5,17, 5, 7)
// console.log(user_slope)

// Basic Arrow Function
// const function_name = (params) => code to be executed

const tipCalculator = (billAmnt, tipPercent) => billAmnt*tipPercent/100

const tip = tipCalculator(100,20)
// console.log(`The tip is ${tip}`) // String litertal

function fahrenheitToCelsius(f, f1) {
    const celsius = [(f-32)*(5/9), (f1-32)*(5/9)]
    return celsius
}
const ctemp = fahrenheitToCelsius(68, 212)
// console.log(`Your first temperature is ${ctemp[0]} and second temperature is ${ctemp[1]}`)


const milesToKilometers = (m, m1) => [m*1.609, m1*1.609]

const kdist = milesToKilometers(5, 26.2)
// console.log(`Your first distance is ${kdist[0]} and second distance is ${kdist[1]}`)

function calcualateTotalCost(p,tr,sf) {
    const tc = p + (p*tr)+ sf
    return tc
}
const total_cost = calcualateTotalCost(50,0.06,8)

// console.log(`Your total cost is ${total_cost} including shipping fee.`)

// instead of negative numbers for end indexs use:
// listname[listname.length - 1]

// song java script
// const myplaylist = ["Unforgetable", "Purple Smoke", "Hennyinmytea", "Amnesia"]
// console.log(myplaylist)
// console.log(myplaylist[0])
// console.log(myplaylist[2])
// console.log(myplaylist[myplaylist.length - 1])
// myplaylist.push("lights_burns_dimmer")
// myplaylist.unshift("Spaceship")
// console.log(myplaylist,myplaylist.length)
// const removedsong = myplaylist.pop()
// console.log(removedsong)
// myplaylist[1] = "Flashing Lights"
// console.log(myplaylist)


// Stadard for Loop

// const classes = ["HTMl", "CSS", "JavaScript", "Databases"];
// let total = 0


// for (let i = 0; i < classes.length; i++) {
//     console.log(`Coding Language: ${classes[i]}`)
//     total += 1
// }
// console.log(total)


// looping activity

const dataset = [88, 94, 76, 100, 82, 91]
let totalpoints = 0
let avg = 0
let highscore = 0
for (let i = 0; i < dataset.length; i++) {
    totalpoints += dataset[i]
    avg = totalpoints/dataset.length+1
    if (dataset[i] > highscore) {
        highscore = dataset[i]
    }
}
console.log(`Total Points: ${totalpoints}`)
console.log(`Class Average: ${avg}`)
console.log(`Highest Score: ${highscore}%`)
