/* // 1. Personalized Greeting

var userName = window.prompt("Please enter your name:");
var age = window.prompt("Please enter your age:");
var yaerOfBorn = 2026 - age;
console.log("Hello " + userName + "! you are " + age + " years old and you were born around " + yaerOfBorn);
_______________________________________________________________________________________________________________________ */

/* // 2. Currency Converter

var amountEGP = Number(window.prompt('Please enter an amount in EGP'));
var usd = amountEGP / 47.22;
var eur = amountEGP / 54.35;
var gbp = amountEGP / 61.95;
console.log(amountEGP + " EGP = $" + usd.toFixed(2) + " USD , €" + eur.toFixed(2) + " EUR , £" + gbp.toFixed(2) + " GBP");
__________________________________________________________________________________________________________________________ */

/* // 3. Even or Odd Checker

var num = Number(window.prompt('Please enter a number'));

if(num % 2 === 0 ){
    console.log(num + " is an even number")
} else{
    console.log(num + " is odd number")
}
_______________________________________________________________________________________________________________________ */

/* // 4. Time of Day Greeting

var hour = 25;

if(hour > 0 && hour <= 11){
    console.log("Good afternoon!")
}else if(hour > 11 && hour <= 17) {
    console.log("Good morning!")
} else {
    console.log("Good evening!") 
}
_______________________________________________________________________________________________________________________ */

/* // 5. Average Score Calculator

var score1 = Number(window.prompt('Please enter a number'));
var score2 = Number(window.prompt('Please enter another number'));
var score3 = Number(window.prompt('Please enter another number'));
var avg = (score1 + score2 + score3) / 3;  

if(avg >= 50){
    console.log("Average: " + avg.toFixed(2) + " , Status: Pass")
}else{
    console.log("Average: " + avg.toFixed(2) + " , Status: Fail")
}
_______________________________________________________________________________________________________________________ */

/* // 6. Simple Calculator

var num1 = Number(window.prompt('Please enter a number'));
var num2 = Number(window.prompt('Please enter another number'));
var operator = window.prompt('Please enter an operator')

switch(operator){
    case "+":
        console.log( String(num1) + " + " + String(num2) +  " = "  + (num1 + num2))
        break;
    case "-":
        console.log( String(num1) + " - " + String(num2) +  " = "  + (num1 - num2))
        break;
    case "*":
        console.log( String(num1) + " * " + String(num2) +  " = "  + (num1 * num2))
        break;
    case "/":
        console.log( String(num1) + " / " + String(num2) +  " = "  + (num1 / num2).toFixed(2))
        break;
}
_______________________________________________________________________________________________________________________ */

/* // 7. Multiplication Table

var num = Number(window.prompt('Please enter a number'));
for( var x = 1 ; x <= 10 ; x++){
    console.log(num + " x " + x + " = " + (num * x))
}
_______________________________________________________________________________________________________________________ */

/* // 8. Even Numbers Printer

var result = "";
for(var x = 2 ; x <= 10 ; x+=2){
    result += x;
}
console.log(result)
_______________________________________________________________________________________________________________________ */

/* // 9. Factorial Calculator

var num = 5
var fact = 1
for(var x = 1 ; x <= num ; x++){
    fact *= x
}
console.log(fact) 
_______________________________________________________________________________________________________________________*/

/* // 10. Smallest Integer Finder

var n = 1
while( n * n <= 50 ){
    n++
}
console.log(n)
_______________________________________________________________________________________________________________________ */

/* // 11. Value Swapper

var num1 = Number(window.prompt('Please enter a number'));
var num2 = Number(window.prompt('Please enter another number'));

num1 = num1 + num2 
num2 = num1 - num2 
num1 = num1 - num2

console.log("After Swapping: num1 = " + num1 + ", " + "num2 = " + num2)
_______________________________________________________________________________________________________________________ */

/* // 12. Movie Access Checker

var age = Number(window.prompt('Please enter your age'))
var hasTicket = Boolean(window.prompt('Do you have a ticket? (yes / no )')) === "yes"

if (age >= 18 || hasTicket){
    console.log("Access granted: true")
}else{
    console.log("Access granted: false")
}
_______________________________________________________________________________________________________________________ */

/* // 13. Largest Number Finder

var num1 = Number(window.prompt('Please enter a number'));
var num2 = Number(window.prompt('Please enter another number'));
var num3 = Number(window.prompt('Please enter another number'));
var max 
if ( num1 > num2 ){
    if(num1 > num3){
        max = num1        
    }
    else{
        max = num3
    }
}else{
    if(num2 > num3){
        max = num2
    }else{
        max = num3
    }
}
console.log("Largest number is: " + max)
_______________________________________________________________________________________________________________________ */

/* // 14. Salary Calculator

var hours = Number(window.prompt('Please enter your work hours'));
var hourlyRate = Number(window.prompt('Please enter your hourly rate'));
var regular;
var overtime;

if (hours > 40) {
    regular = 40 * hourlyRate;
    overtime = (hours - 40) * hourlyRate * 1.5;
} else {
    regular = hours * hourlyRate;
    overtime = 0;
}

var total = regular + overtime;
console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);
_______________________________________________________________________________________________________________________ */

/* // 15. BMI Calculator

var weight = Number(window.prompt('Please enter your weight'));
var height = Number(window.prompt('Please enter your height'));
var bmi = weight / (height * height) ;
if (bmi < 18.5){
    console.log("BMI: " + bmi.toFixed(2) + " - Underweight")
}else if (bmi < 25){
    console.log("BMI: " + bmi.toFixed(2) + " - Normal weight")
}else if (bmi < 30){
    console.log("BMI: " + bmi.toFixed(2) + " - Overweight")
}else{
        console.log("BMI: " + bmi.toFixed(2) + " - Obese")
}
_______________________________________________________________________________________________________________________ */

/* // 16. Shopping Cart Total

var amount = Number(window.prompt('Please enter an amount'));
var tax = amount * 0.1;
var discount = 0
if (amount > 100 ){
    discount = amount * 0.05
}

var final= amount + tax - discount
console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + final)
_______________________________________________________________________________________________________________________ */

/* // 17. ATM Simulator

var operation = Number(window.prompt('Please enter operation (1 - 2 - 3 ) (1:Balance, 2:Withdraw, 3:Deposit) '));
var currentBalance = Number(window.prompt('Please enter your currentBalance'));
var amount
switch(operation){
    case 1:
        console.log("Your balance is : $" + currentBalance)
        break
    case 2:
        amount = Number(window.prompt('Please enter an amount'));
        currentBalance = currentBalance - amount
        console.log("Withdrew $" + amount + ". New balance: $" + currentBalance)
        break
    case 3:
        amount = Number(window.prompt('Please enter an amount'));
        currentBalance = currentBalance + amount
        console.log("Deposited $" + amount + ". New balance: $" + currentBalance)
        break
    
}
_______________________________________________________________________________________________________________________ */

/* // 18. FizzBuzz

var output;
for (var x = 1; x <= 100; x++) {
    if (x % 3 === 0 && x % 5 === 0) {
        output = "FizzBuzz";
    } else if (x % 3 === 0) {
        output = "Fizz";
    } else if (x % 5 === 0) {
        output = "Buzz";
    } else {
        output = x;
    }
    console.log(output);
}
_______________________________________________________________________________________________________________________ */

/* // 19. Star Pattern Printer

var rows = Number(window.prompt('Please enter number of rows'));

for (var i = 1; i <= rows; i++) {
    var line = "";
    for (var j = 1; j <= i; j++) {
        line += "*";
    }
    console.log(line);
}
_______________________________________________________________________________________________________________________ */

// 20. Sum of Digits

var num = window.prompt('Please enter a number');
var sum = 0;

for (var x = 0; x < num.length; x++) {
    sum = sum + Number(num[x]);
}

console.log("Sum of digits: " + sum);