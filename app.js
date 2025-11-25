// Answer1

var city = prompt("Enter your city name:");

if (city === "Karachi" || city === "karachi") {
  alert("Welcome to city of lights");
  console.log("Welcome to city of lights");
}

if (city === "Lahore" || city === "lahore") {
  alert("Cultural Heart of Pakistan");
  console.log("Cultural Heart of Pakistan");
}

if (city === "Multan" || city === "multan") {
  alert("City of Saints");
  console.log("City of Saints");
}

if (city === "Islamabad" || city === "islamabad") {
  alert("City of Islam");
  console.log("City of Islam");
}

// Answer2

var gender = prompt("Enter your gender (male/female):");

if (gender === "male" || gender === "Male") {
  alert("Good Morning Sir");
  console.log("Good Morning Sir");
}

if (gender === "female" || gender === "Female") {
  alert("Good Morning Ma’am");
  console.log("Good Morning Ma’am");
}

// Answer3

var color = prompt("Enter traffic signal color (Red, Yellow or Green):");

if (color === "Red" || color === "red") {
  alert("Must Stop");
  console.log("Must Stop");
}

if (color === "Yellow" || color === "yellow") {
  alert("Ready to move");
  console.log("Ready to move");
}

if (color === "Green" || color === "green") {
  alert("Move now");
  console.log("Move now");
}

// Answer4

var fuel = prompt("Enter remaining fuel in litres:");

if (fuel < 0.25) {
  alert("Please refill the fuel in your car");
  console.log("Please refill the fuel in your car");
}

// Answer5

// a) Alert is working properly

var a = 4;

if (++a === 5) {
    alert("given condition for variable a is true");
}


// b) Alert is not working because the condition is false

var b = 82;

if (b++ === 83) {
    alert("given condition for variable b is true");
}

// c) Condition 2 and 4 Alert is working because they are true

var c = 12;

if (c++ === 13) {
    alert("condition 1 is true");
}
if (c === 13) {
    alert("condition 2 is true");
}
if (++c < 14) {
    alert("condition 3 is true");
}
if (c === 14) {
    alert("condition 4 is true");
}


// d) Alert shows only "The cost equals" because in alert tatalcost variablemust be Concatenated with string for correct output

var materialCost = 20000;

var laborCost = 2000;

var totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
}


// e) It shows true because the condition is true by default.

if (true) {
    alert("True");
}

if (false) {
    alert("False");
}



// f) It shows alert because the condition is true by default.

if ("car" < "cat") {
    alert("car is smaller than cat");
}

// Answer6

// marks of 3 subjects
var sub1 = +prompt("Enter marks obtained in Subject 1 from 100:");
var sub2 = +prompt("Enter marks obtained in Subject 2 from 100:");
var sub3 = +prompt("Enter marks obtained in Subject 3 from 100:");

// total marks
var totalMarks = 300;

// obtained marks
var obtained = sub1 + sub2 + sub3;

// percentage
var percentage = (obtained / totalMarks) * 100;

// grade and remarks
var grade = "";
var remarks = "";

// Grade conditions
if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
}

if (percentage >= 70 && percentage < 80) {
    grade = "A";
    remarks = "Good";
}

if (percentage >= 60 && percentage < 70) {
    grade = "B";
    remarks = "You need to improve";
}

if (percentage < 60) {
    grade = "Fail";
    remarks = "Sorry";
}

// Show in alert
alert(
    "Total Marks: " + totalMarks +
    "\nMarks Obtained: " + obtained +
    "\nPercentage: " + percentage +
    "\nGrade: " + grade +
    "\nRemarks: " + remarks
);

// Also show in console
console.log("Total Marks: " + totalMarks);
console.log("Marks Obtained: " + obtained);
console.log("Percentage: " + percentage);
console.log("Grade: " + grade);
console.log("Remarks: " + remarks);

// Answer7

// secret number (1 to 10)
var secret = 7;

// Guess the number
var guess = +prompt("Guess the secret number (1 to 10):");

// Conditions
if (guess === secret) {
    alert("Bingo! Correct answer");
    console.log("Bingo! Correct answer");
}

if (guess + 1 === secret) {
    alert("Close enough to the correct answer");
    console.log("Close enough to the correct answer");
}

if (guess !== secret && guess + 1 !== secret) {
    alert("Wrong guess!");
    console.log("Wrong guess!");
}

// Answer8

var number = +prompt("Enter a number:");

// Check if the number is divisible by 3

if (number % 3 === 0) {
    alert("The number " + number + " is divisible by 3.");
    console.log("The number " + number + " is divisible by 3.");
} else {
    alert("The number " + number + " is not divisible by 3.");
    console.log("The number " + number + " is not divisible by 3.");
}

// Answer9

var number = +prompt("Enter a number:");

// Check if the number is odd
if (number % 2 === 0) {
    alert("The number " + number + " is even.");
    console.log("The number " + number + " is even.");
} else {
    alert("The number " + number + " is odd.");
    console.log("The number " + number + " is odd.");
}

// Answer10

// temperature input
var temperature = +prompt("Enter the temperature in celsius:");

// conditions

if (temperature > 40) {
    alert("It is too hot outside.");
    console.log("It is too hot outside.");
}

if (temperature > 30 && temperature <= 40) {
    alert("The Weather today is Normal.");
    console.log("The Weather today is Normal.");
}

if (temperature > 20 && temperature <= 30) {
    alert("Today's Weather is cool.");
    console.log("Today's Weather is cool.");
}

if (temperature > 10 && temperature <= 20) {
    alert("OMG! Today's weather is so Cool.");
    console.log("OMG! Today's weather is so Cool.");
}

if (temperature <= 10) {
    alert("It's very cold today!");
    console.log("It's very cold today!");
}

// Answer11

// first number
var num1 = +prompt("Enter the first number:");

// second number
var num2 = +prompt("Enter the second number:");

// operation to perform
var operator = prompt("Enter the operation (+, -, *, /, %):");

// Perform calculation using if statements
if (operator === "+") {
    var result = num1 + num2;
    alert("Result: " + result);
    console.log("Result: " + result);
}

if (operator === "-") {
    var result = num1 - num2;
    alert("Result: " + result);
    console.log("Result: " + result);
}

if (operator === "*") {
    var result = num1 * num2;
    alert("Result: " + result);
    console.log("Result: " + result);
}

if (operator === "/") {
    var result = num1 / num2;
    alert("Result: " + result);
    console.log("Result: " + result);
}

if (operator === "%") {
    var result = num1 % num2;
    alert("Result: " + result);
    console.log("Result: " + result);
}