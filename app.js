// Q1.
var num = prompt("Enter a positive number:");
num = Number(num); // Convert input to number

if (num > 0 && !isNaN(num)) {
    console.log("Number: " + num);
    console.log("Round off value: " + Math.round(num));
    console.log("Floor value: " + Math.floor(num));
    console.log("Ceil value: " + Math.ceil(num));
} else {
    console.log("Please enter a valid positive number!");
}


// Q2.


var num = prompt("Enter a negative floating point number:");
num = Number(num);

if (num < 0 && !isNaN(num)) {
    console.log("Number: " + num);
    console.log("Round off value: " + Math.round(num));
    console.log("Floor value: " + Math.floor(num));
    console.log("Ceil value: " + Math.ceil(num));
} else {
    console.log("Please enter a valid negative floating point number!");
}


// Q3.

var num = prompt("Enter any number:");
num = Number(num); 

if (!isNaN(num)) {
    console.log("Number: " + num);
    console.log("Absolute value: " + Math.abs(num));
} else {
    console.log("Please enter a valid number!");
}

// Q5.

var coin = Math.random(); 
var coinResult;

if (coin < 0.5) {
    coinResult = "Heads";
} else {
    coinResult = "Tails";
}


console.log("The coin toss result is: " + coinResult);

// Q6.


var randomNumber = Math.floor(Math.random() * 100) + 1;


console.log("Random number between 1 and 100: " + randomNumber);

innerHTML = "Random number between 1 and 100: " + randomNumber;


// Q7.

var userInput = prompt("Enter your weight (e.g., 50, 50kgs, 50.2kgs, 50.2kilograms):");


var weight = parseFloat(userInput);

if (!isNaN(weight)) {
    console.log("Your weight is: " + weight + " kilograms");
} else {
    console.log("Invalid input! Please enter a valid weight.");
}

// Q8.


var secretNumber = Math.floor(Math.random() * 10) + 1;


var userGuess = prompt("Guess the secret number between 1 and 10:");
userGuess = Number(userGuess); 

if (userGuess >= 1 && userGuess <= 10 && !isNaN(userGuess)) {
    if (userGuess === secretNumber) {
        console.log("Congratulations! You guessed the secret number: " + secretNumber);
    } else {
        console.log("Sorry! The secret number was " + secretNumber + ". Try again!");
    }
} else {
    console.log("Invalid input! Please enter a number between 1 and 10.");
}
